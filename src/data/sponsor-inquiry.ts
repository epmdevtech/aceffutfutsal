type SponsorInquiry = {
  heading: string;
  instructions: string;
  label: string;
  url: string;
};

const previewInquiry: SponsorInquiry = {
  heading: 'Apoie a formação no futsal',
  instructions:
    'Abra o Instagram da Aceffut, toque em Mensagem e informe o nome da sua empresa. Peça o contato de quem cuida dos apoios.',
  label: 'Fale sobre patrocínio no Instagram',
  url: 'https://www.instagram.com/aceffutfutsal/'
};

export function getSponsorInquiry(includePreview: boolean) {
  return includePreview ? previewInquiry : null;
}

export type { SponsorInquiry };
