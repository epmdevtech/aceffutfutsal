import { describe, expect, it } from 'vitest';
import {
  EnrollmentSchema,
  type EnrollmentFormData
} from '@/features/home/enrollment-schema';

const validEnrollment = {
  parentName: 'Responsavel Teste',
  athleteName: 'Atleta Teste',
  athleteAge: '10',
  phone: '00000000000',
  category: 'Categoria Teste'
} satisfies EnrollmentFormData;

describe('EnrollmentSchema', () => {
  it('aceita todos os campos obrigatórios sem mensagem', () => {
    expect(EnrollmentSchema.parse(validEnrollment)).toEqual(validEnrollment);
  });

  it('mantém a mensagem opcional quando preenchida', () => {
    const data = { ...validEnrollment, message: 'Mensagem de teste' };
    expect(EnrollmentSchema.parse(data)).toEqual(data);
  });

  it.each(['4', '20'])('aceita a idade limite de %s anos', (athleteAge) => {
    expect(
      EnrollmentSchema.safeParse({ ...validEnrollment, athleteAge }).success
    ).toBe(true);
  });

  it.each([
    ['parentName', 'AB'],
    ['athleteName', 'CD'],
    ['athleteAge', '3'],
    ['athleteAge', '21'],
    ['athleteAge', 'abc'],
    ['phone', '000000000'],
    ['category', '']
  ])('rejeita %s inválido', (field, value) => {
    const result = EnrollmentSchema.safeParse({
      ...validEnrollment,
      [field]: value
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(Object.keys(result.error.flatten().fieldErrors)).toEqual([field]);
    }
  });

  it('identifica os campos obrigatórios quando o formulário está vazio', () => {
    const result = EnrollmentSchema.safeParse({});

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.map(({ path }) => path[0])).toEqual([
        'parentName',
        'athleteName',
        'athleteAge',
        'phone',
        'category'
      ]);
    }
  });
});
