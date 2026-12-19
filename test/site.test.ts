import { test } from 'node:test'
import assert from 'node:assert/strict'
import { questions, results, calculateResult } from '../src/lib/quiz.ts'
import { validateBooking } from '../src/lib/booking.ts'
import { whatsappUrl, WHATSAPP_NUMBER } from '../src/lib/config.ts'

test('triagem: cada perfil aponta para o visto esperado', () => {
  assert.equal(calculateResult({ ancestry: 'ancestry', income: 'passive' }), 'citizenship')
  assert.equal(calculateResult({ ancestry: 'no', income: 'passive' }), 'd7')
  assert.equal(calculateResult({ ancestry: 'no', income: 'remote' }), 'd8')
  assert.equal(calculateResult({ ancestry: 'no', income: 'business' }), 'd2')
  assert.equal(calculateResult({ ancestry: 'no', income: 'jobseek' }), 'jobseek')
})

test('triagem: sem base não inventa um visto', () => {
  assert.equal(calculateResult({ ancestry: 'no', income: 'none' }), 'avaliacao')
  assert.equal(calculateResult({ ancestry: 'resident', income: 'passive' }), 'avaliacao')
  assert.equal(calculateResult({}), 'avaliacao')
})

test('triagem: títulos cabem no limite da API (visto, máx. 80)', () => {
  for (const result of Object.values(results)) {
    assert.ok(result.title.length <= 80, result.title)
    assert.match(result.time, /estimativa|Depende/)
  }
  assert.equal(questions.length, 5)
})

const valido = {
  tipo: 'avaliacao',
  metodo: 'pix',
  nome: 'Maria Exemplo',
  email: 'maria@example.com',
  telefone: '',
  data: '2099-01-10',
  hora: '10:30',
}
const agora = new Date('2099-01-01T09:00:00')

test('agendamento válido passa', () => {
  assert.equal(validateBooking(valido, agora), null)
  assert.equal(
    validateBooking({ ...valido, email: '', telefone: '+55 11 90000-0000' }, agora),
    null,
  )
})

test('agendamento: exige tipo, método, nome e contacto', () => {
  assert.match(validateBooking({ ...valido, tipo: null }, agora) ?? '', /tipo de consulta/)
  assert.match(validateBooking({ ...valido, metodo: null }, agora) ?? '', /pagamento/)
  assert.match(validateBooking({ ...valido, nome: '  ' }, agora) ?? '', /nome/)
  assert.match(validateBooking({ ...valido, email: '', telefone: '' }, agora) ?? '', /responder/)
  assert.match(validateBooking({ ...valido, email: 'sem-arroba' }, agora) ?? '', /email/)
})

test('agendamento: data/hora têm de existir e ser futuras', () => {
  assert.match(validateBooking({ ...valido, data: '' }, agora) ?? '', /data/)
  assert.match(validateBooking({ ...valido, hora: '25:99' }, agora) ?? '', /hora/)
  assert.match(
    validateBooking({ ...valido, data: '2099-01-01', hora: '08:00' }, agora) ?? '',
    /futuras/,
  )
})

test('whatsapp: URL centralizada e mensagem codificada', () => {
  assert.match(WHATSAPP_NUMBER, /^\d+$/)
  assert.equal(whatsappUrl(), `https://wa.me/${WHATSAPP_NUMBER}`)
  assert.equal(
    whatsappUrl('Olá, tudo bem?'),
    `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%2C%20tudo%20bem%3F`,
  )
})
