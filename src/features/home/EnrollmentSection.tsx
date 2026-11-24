import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Send,
  Phone,
  MessageSquare,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

const EnrollmentSchema = z.object({
  parentName: z
    .string()
    .min(3, 'Nome do responsável deve ter pelo menos 3 caracteres'),
  athleteName: z
    .string()
    .min(3, 'Nome do aluno deve ter pelo menos 3 caracteres'),
  athleteAge: z
    .string()
    .min(1, 'Informe a idade')
    .refine((val) => {
      const num = parseInt(val, 10);
      return !isNaN(num) && num >= 4 && num <= 20;
    }, 'Idade deve estar entre 4 e 20 anos'),
  phone: z
    .string()
    .min(10, 'Informe um telefone/WhatsApp válido com DDD (mínimo 10 dígitos)'),
  category: z.string().min(1, 'Selecione a categoria ou turno de interesse'),
  message: z.string().optional()
});

type EnrollmentFormData = z.infer<typeof EnrollmentSchema>;

export const EnrollmentSection: React.FC = () => {
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<
    string | null
  >(null);
  const confirmationHeading = useRef<HTMLHeadingElement>(null);
  const restoreFormFocus = useRef(false);
  const targetWhatsApp = import.meta.env.VITE_WHATSAPP_NUMBER?.trim();
  const hasWhatsApp = Boolean(
    targetWhatsApp && /^[1-9][0-9]{7,14}$/.test(targetWhatsApp)
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setFocus
  } = useForm<EnrollmentFormData>({
    resolver: zodResolver(EnrollmentSchema)
  });

  useEffect(() => {
    if (submittedWhatsAppUrl) {
      confirmationHeading.current?.focus();
    } else if (restoreFormFocus.current) {
      restoreFormFocus.current = false;
      setFocus('parentName');
    }
  }, [setFocus, submittedWhatsAppUrl]);

  const onSubmit = (data: EnrollmentFormData) => {
    if (!hasWhatsApp) return;

    const textMessage = `*Novo Contato de Interesse - ACEFF Futsal*
----------------------------------------
*Responsável:* ${data.parentName}
*Aluno(a):* ${data.athleteName}
*Idade:* ${data.athleteAge} anos
*WhatsApp do Responsável:* ${data.phone}
*Categoria de Interesse:* ${data.category}
${data.message ? `*Mensagem/Dúvida:* ${data.message}` : ''}
----------------------------------------
_Mensagem gerada pelo site institucional aceffutfutsal.com.br_`;

    const encoded = encodeURIComponent(textMessage);
    const waUrl = `https://wa.me/${targetWhatsApp}?text=${encoded}`;

    setSubmittedWhatsAppUrl(waUrl);

    // Open WhatsApp in new tab
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    restoreFormFocus.current = true;
    setSubmittedWhatsAppUrl(null);
    reset();
  };

  return (
    <section
      id="matricula"
      className="py-24 bg-gradient-to-b from-slate-950 to-slate-900 relative border-t border-slate-900"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-700/20 border border-red-500/40 text-red-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Phone className="w-3.5 h-3.5" />
            <span>Matrículas e Aulas Experimentais</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 uppercase tracking-tight">
            Manifeste Seu Interesse
          </h2>
          <p className="mt-4 text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            {hasWhatsApp
              ? 'Preencha os dados abaixo para preparar uma mensagem de interesse para a coordenação.'
              : 'O atendimento pelo formulário está indisponível. Fale com a ACEFF pelo Instagram.'}
          </p>
        </div>

        <div className="rounded-3xl bg-slate-950 border border-slate-800 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

          {!hasWhatsApp ? (
            <a
              href="https://www.instagram.com/aceffutfutsal/"
              className="relative inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 font-bold text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
            >
              Fale com a ACEFF pelo Instagram
            </a>
          ) : submittedWhatsAppUrl ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-green-500/10 text-green-400 mx-auto flex items-center justify-center border border-green-500/30">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3
                ref={confirmationHeading}
                tabIndex={-1}
                className="text-2xl font-bold text-slate-100"
              >
                Sua mensagem está pronta para você revisar e enviar.
              </h3>
              <p className="text-slate-400 text-sm max-w-md mx-auto">
                Se a janela do WhatsApp não abriu automaticamente, clique no
                botão abaixo para iniciar a conversa:
              </p>
              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href={submittedWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-green-400 hover:bg-green-300 text-slate-950 font-bold text-sm uppercase px-8 py-3.5 rounded-full shadow-lg shadow-green-900/30 transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Abrir Conversa no WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3.5 rounded-full bg-slate-900 text-slate-300 hover:text-white font-semibold text-xs uppercase border border-slate-800"
                >
                  Enviar Outro Contato
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Nome do Responsável */}
                <div>
                  <label
                    htmlFor="parentName"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Nome do Responsável *
                  </label>
                  <input
                    id="parentName"
                    aria-invalid={!!errors.parentName}
                    aria-describedby={
                      errors.parentName ? 'parentName-error' : undefined
                    }
                    type="text"
                    placeholder="Ex: Carlos Silva"
                    {...register('parentName')}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm transition-all"
                  />
                  {errors.parentName && (
                    <span className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span id="parentName-error" role="alert">
                        {errors.parentName.message}
                      </span>
                    </span>
                  )}
                </div>

                {/* Nome do Aluno */}
                <div>
                  <label
                    htmlFor="athleteName"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Nome do Aluno(a) / Atleta *
                  </label>
                  <input
                    id="athleteName"
                    aria-invalid={!!errors.athleteName}
                    aria-describedby={
                      errors.athleteName ? 'athleteName-error' : undefined
                    }
                    type="text"
                    placeholder="Ex: Lucas Silva"
                    {...register('athleteName')}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm transition-all"
                  />
                  {errors.athleteName && (
                    <span className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span id="athleteName-error" role="alert">
                        {errors.athleteName.message}
                      </span>
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Idade */}
                <div>
                  <label
                    htmlFor="athleteAge"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Idade da Criança/Jovem *
                  </label>
                  <input
                    id="athleteAge"
                    aria-invalid={!!errors.athleteAge}
                    aria-describedby={
                      errors.athleteAge ? 'athleteAge-error' : undefined
                    }
                    type="number"
                    min="4"
                    max="20"
                    placeholder="Ex: 9"
                    {...register('athleteAge')}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm transition-all"
                  />
                  {errors.athleteAge && (
                    <span className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span id="athleteAge-error" role="alert">
                        {errors.athleteAge.message}
                      </span>
                    </span>
                  )}
                </div>

                {/* Telefone / WhatsApp */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                  >
                    WhatsApp com DDD *
                  </label>
                  <input
                    id="phone"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    type="tel"
                    placeholder="Ex: (45) 99999-9999"
                    {...register('phone')}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm transition-all"
                  />
                  {errors.phone && (
                    <span className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span id="phone-error" role="alert">
                        {errors.phone.message}
                      </span>
                    </span>
                  )}
                </div>

                {/* Categoria */}
                <div>
                  <label
                    htmlFor="category"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Categoria Desejada *
                  </label>
                  <select
                    id="category"
                    aria-invalid={!!errors.category}
                    aria-describedby={
                      errors.category ? 'category-error' : undefined
                    }
                    {...register('category')}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm transition-all"
                  >
                    <option value="">Selecione...</option>
                    <option value="Sub-07 (5 a 7 anos)">
                      Sub-07 (5 a 7 anos)
                    </option>
                    <option value="Sub-09 (8 e 9 anos)">
                      Sub-09 (8 e 9 anos)
                    </option>
                    <option value="Sub-11 (10 e 11 anos)">
                      Sub-11 (10 e 11 anos)
                    </option>
                    <option value="Sub-13 (12 e 13 anos)">
                      Sub-13 (12 e 13 anos)
                    </option>
                    <option value="Sub-15 (14 e 15 anos)">
                      Sub-15 (14 e 15 anos)
                    </option>
                    <option value="Sub-17 (16 e 17 anos)">
                      Sub-17 (16 e 17 anos)
                    </option>
                    <option value="Dúvida geral / Orientação de turma">
                      Outro / Orientação
                    </option>
                  </select>
                  {errors.category && (
                    <span className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span id="category-error" role="alert">
                        {errors.category.message}
                      </span>
                    </span>
                  )}
                </div>
              </div>

              {/* Mensagem Opcional */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                >
                  Mensagem Adicional (Opcional)
                </label>
                <textarea
                  id="message"
                  rows={3}
                  placeholder="Ex: Gostaria de saber os horários do período vespertino..."
                  {...register('message')}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm transition-all resize-none"
                />
              </div>

              {/* Notice */}
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs text-slate-400 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  <strong>Aviso Importante:</strong> O envio deste formulário
                  representa um contato prévio de interesse e não constitui
                  matrícula efetiva ou compromisso financeiro. A coordenação
                  entrará em contato para confirmar horários, valores e aula
                  experimental.
                </span>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm uppercase tracking-wider shadow-xl shadow-red-900/40 hover:shadow-amber-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Mensagem para o WhatsApp da ACEFF</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
