import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import ts from 'typescript';

const issues: string[] = [];
const warmUtility =
  /\b(?:bg|text|border|ring|outline|fill|stroke|shadow|accent|decoration|from|via|to|placeholder)-(?:orange|amber|yellow)-\d+\b/;
const gradient =
  /\b(?:(?:repeating-)?(?:linear|radial|conic)-gradient\(|bg-(?:gradient-to-\w+|linear-\w+|radial\b|conic\b))/;
const inlineColor = /#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3})\b/i;
const warmBrandToken =
  /--(?:brand-[\w-]+|primary[\w-]*|accent[\w-]*|ring):\s*#(?:ff6600|ff6b00|ff7a00|ff8c00|f97316|ea580c|fb923c|f59e0b|d97706)\b/i;
const debugCall = /\b(?:console\.(?:log|debug)\s*\(|debugger\s*;)/;
const templateResidue =
  /(?:lovable\.dev|bolt\.new|v0\.dev|(?:vite|react)\.svg|lorem ipsum)/i;
const publicTextIssue = /\uFFFD|\s--\s|&(?:amp;)?(?:nbsp|mdash|ndash);/;

function check(file: string, value: string, rule: RegExp, description: string) {
  const result = value.match(rule);
  if (result) issues.push(`${file}: ${description} (${result[0].trim()})`);
}

function inspectTypeScript(file: string, contents: string) {
  check(file, contents, debugCall, 'depuração no código do navegador');
  const source = ts.createSourceFile(
    file,
    contents,
    ts.ScriptTarget.Latest,
    true
  );
  function visit(node: ts.Node) {
    if (ts.isJsxText(node)) {
      check(
        file,
        node.getFullText(source),
        publicTextIssue,
        'pontuação ou encoding em texto'
      );
    }
    if (ts.isStringLiteral(node) || ts.isTemplateLiteralToken(node)) {
      check(file, node.text, publicTextIssue, 'pontuação ou encoding em texto');
      check(
        file,
        node.text,
        warmUtility,
        'utilitário cromático fora da paleta'
      );
      check(file, node.text, gradient, 'gradiente decorativo');
      if (
        ts.isJsxAttribute(node.parent) ||
        (ts.isPropertyAssignment(node.parent) &&
          node.parent.name.getText(source) === 'color')
      ) {
        check(file, node.text, inlineColor, 'cor inline fora dos tokens');
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}

function inspectPublicMarkdown(file: string, contents: string) {
  const { data, content } = matter(contents);
  if (data.status !== 'published') return;

  const withoutCode = content
    .replace(/^ {0,3}(`{3,}|~{3,}).*\r?\n[\s\S]*?^ {0,3}\1[\t ]*$/gm, '')
    .replace(/`+[^`\r\n]+`+/g, '');
  check(
    file,
    withoutCode,
    publicTextIssue,
    'pontuação ou encoding em Markdown'
  );
  check(file, withoutCode, templateResidue, 'resíduo de template');
  for (const field of ['title', 'description', 'coverAlt']) {
    if (typeof data[field] === 'string') {
      check(
        file,
        data[field],
        publicTextIssue,
        `pontuação ou encoding em ${field}`
      );
    }
  }
}

function inspectSource(directory: string) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      inspectSource(file);
    } else if (
      file.endsWith('.tsx') ||
      file.endsWith('.css') ||
      (directory === path.join('src', 'data') &&
        entry.name.endsWith('.ts') &&
        entry.name !== 'posts.ts')
    ) {
      const contents = fs.readFileSync(file, 'utf8');
      check(file, contents, templateResidue, 'resíduo de template');
      if (file.endsWith('.css')) {
        check(file, contents, gradient, 'gradiente decorativo');
        check(
          file,
          contents,
          warmBrandToken,
          'cor quente em token institucional'
        );
      } else {
        inspectTypeScript(file, contents);
      }
    } else if (/\.mdx?$/.test(file)) {
      inspectPublicMarkdown(file, fs.readFileSync(file, 'utf8'));
    }
  }
}

inspectSource('src');

const styles = fs.readFileSync('src/styles/globals.css', 'utf8');
const brandPrimary = styles.match(/--brand-primary:\s*(#[\da-f]{6})\s*;/i)?.[1];
const template = fs.readFileSync('index.html', 'utf8');
const theme = template.match(
  /name="theme-color"\s+content="(#[\da-f]{6})"/i
)?.[1];

if (!brandPrimary || theme?.toLowerCase() !== brandPrimary.toLowerCase()) {
  issues.push('index.html: theme-color deve corresponder a --brand-primary');
}

for (const file of ['index.html', 'scripts/generate-pages.ts']) {
  const contents = fs.readFileSync(file, 'utf8');
  check(file, contents, warmUtility, 'utilitário cromático fora da paleta');
  check(file, contents, gradient, 'gradiente decorativo');
  check(file, contents, templateResidue, 'resíduo de template');
}

if (issues.length) {
  throw new Error(issues.join('\n'));
}
console.log('Auditoria estática de identidade e conteúdo aprovada.');
