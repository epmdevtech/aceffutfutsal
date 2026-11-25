import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { EnrollmentSchema, type EnrollmentFormData } from './enrollment-schema';
import { categoryOption, sportCategories } from '@/data/categories';
import type { SportCategory } from '@/data/categories';

type EnrollmentSectionProps = { consultation?: { category: SportCategory } };

export const EnrollmentSection: React.FC<EnrollmentSectionProps> = ({
  consultation
}) => {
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
    setFocus,
    setValue
  } = useForm<EnrollmentFormData>({
    resolver: zodResolver(EnrollmentSchema)
  });

  useEffect(() => {
    if (!consultation || !hasWhatsApp) return;
    setSubmittedWhatsAppUrl(null);
    setValue('category', categoryOption(consultation.category), {
      shouldValidate: true
    });
  }, [consultation, hasWhatsApp, setValue]);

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
*Responsável:* ${data.parentName}
*Aluno(a):* ${data.athleteName}
*Idade:* ${data.athleteAge} anos
*WhatsApp do Responsável:* ${data.phone}
*Categoria de Interesse:* ${data.category}
${data.message ? `*Mensagem/Dúvida:* ${data.message}` : ''}
_Contato pelo site da ACEFF Futsal_`;

    const encoded = encodeURIComponent(textMessage);
    const waUrl = `https://wa.me/${targetWhatsApp}?text=${encoded}`;

    setSubmittedWhatsAppUrl(waUrl);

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
      className="py-16 md:py-20 bg-surface relative border-t border-line"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight">
            Interesse em matrícula
          </h2>
          <p className="mt-4 text-muted text-base max-w-2xl mx-auto leading-relaxed">
            {hasWhatsApp
              ? 'Informe seus dados para preparar uma mensagem à coordenação. Confirme as turmas pelo WhatsApp.'
              : 'O atendimento pelo formulário está indisponível. Fale com a ACEFF pelo Instagram.'}
          </p>
        </div>

        <div className="rounded-panel bg-background border border-line p-6 sm:p-10 relative overflow-hidden">
          {!hasWhatsApp ? (
            <>
              {consultation && (
                <p className="mb-3 text-sm text-foreground" role="status">
                  Categoria de interesse:{' '}
                  {categoryOption(consultation.category)}
                </p>
              )}
              <a
                href="https://www.instagram.com/aceffutfutsal/"
                className="action-primary px-6 py-3 text-sm"
              >
                Fale com a ACEFF pelo Instagram
              </a>
            </>
          ) : submittedWhatsAppUrl ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-panel bg-success-surface text-success mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3
                ref={confirmationHeading}
                tabIndex={-1}
                className="text-2xl font-bold text-foreground"
              >
                Sua mensagem está pronta para você revisar e enviar.
              </h3>
              <p className="text-muted text-sm max-w-md mx-auto">
                Se a janela do WhatsApp não abriu automaticamente, clique no
                botão abaixo para iniciar a conversa:
              </p>
              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href={submittedWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-primary px-6 py-3 text-sm"
                >
                  <span>Abrir conversa no WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="action-secondary px-6 py-3 text-sm"
                >
                  Preparar outra mensagem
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
                <div>
                  <label
                    htmlFor="parentName"
                    className="block text-xs font-bold uppercase tracking-wider text-muted mb-2"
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

                    {...register('parentName')}
                    className="w-full px-4 py-3 rounded-panel bg-background border border-field text-foreground placeholder-muted text-sm transition-colors"
                  />
                  {errors.parentName && (
                    <span className="text-danger text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span id="parentName-error" role="alert">
                        {errors.parentName.message}
                      </span>
                    </span>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="athleteName"
                    className="block text-xs font-bold uppercase tracking-wider text-muted mb-2"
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

                    {...register('athleteName')}
                    className="w-full px-4 py-3 rounded-panel bg-background border border-field text-foreground placeholder-muted text-sm transition-colors"
                  />
                  {errors.athleteName && (
                    <span className="text-danger text-xs mt-1.5 flex items-center gap-1">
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
                    className="block text-xs font-bold uppercase tracking-wider text-muted mb-2"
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

                    {...register('athleteAge')}
                    className="w-full px-4 py-3 rounded-panel bg-background border border-field text-foreground placeholder-muted text-sm transition-colors"
                  />
                  {errors.athleteAge && (
                    <span className="text-danger text-xs mt-1.5 flex items-center gap-1">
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
                    className="block text-xs font-bold uppercase tracking-wider text-muted mb-2"
                  >
                    WhatsApp com DDD *
                  </label>
                  <input
                    id="phone"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    type="tel"
                    placeholder="(00) 00000-0000"
                    {...register('phone')}
                    className="w-full px-4 py-3 rounded-panel bg-background border border-field text-foreground placeholder-muted text-sm transition-colors"
                  />
                  {errors.phone && (
                    <span className="text-danger text-xs mt-1.5 flex items-center gap-1">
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
                    className="block text-xs font-bold uppercase tracking-wider text-muted mb-2"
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
                    className="w-full px-4 py-3 rounded-panel bg-surface border border-line text-foreground text-sm transition-colors"
                  >
                    <option value="">Selecione uma opção</option>
                    {sportCategories.map((category) => (
                      <option
                        key={category.id}
                        value={categoryOption(category)}
                      >
                        {categoryOption(category)}
                      </option>
                    ))}
                    <option value="Dúvida geral / Orientação de turma">
                      Outro / Orientação
                    </option>
                  </select>
                  {errors.category && (
                    <span className="text-danger text-xs mt-1.5 flex items-center gap-1">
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
                  className="block text-xs font-bold uppercase tracking-wider text-muted mb-2"
                >
                  Mensagem (opcional)
                </label>
                <textarea
                  id="message"
                  rows={3}
                  placeholder="Escreva sua dúvida"
                  {...register('message')}
                  className="w-full px-4 py-3 rounded-panel bg-background border border-field text-foreground placeholder-muted text-sm transition-colors resize-none"
                />
              </div>

              {/* Notice */}
              <div className="p-4 rounded-panel bg-surface border border-line text-xs text-muted flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>
                  Este formulário prepara uma mensagem de interesse. Confirme a
                  matrícula, os horários e a aula experimental com a
                  coordenação.
                </span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="action-primary w-full px-6 py-3 text-sm"
                >
                  <span>Enviar mensagem pelo WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
