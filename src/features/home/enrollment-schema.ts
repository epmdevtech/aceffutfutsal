import { z } from 'zod';

export const EnrollmentSchema = z.object({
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

export type EnrollmentFormData = z.infer<typeof EnrollmentSchema>;
