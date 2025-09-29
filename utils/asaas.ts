import axios from 'axios'

const ASAAS_BASE_URL = 'https://www.asaas.com/api/v3' // URL de produção
const ASAAS_API_KEY = process.env.ASAAS_API_KEY

if (!ASAAS_API_KEY) {
  throw new Error('ASAAS_API_KEY não está configurada nas variáveis de ambiente')
}

const asaasApi = axios.create({
  baseURL: ASAAS_BASE_URL,
  headers: {
    'access_token': ASAAS_API_KEY,
    'Content-Type': 'application/json',
  },
})

export interface CreatePaymentData {
  customer: string
  billingType: 'UNDEFINED' | 'BOLETO' | 'CREDIT_CARD' | 'PIX'
  value: number
  dueDate: string
  description?: string
  externalReference?: string
}

export interface AsaasPaymentResponse {
  object: string
  id: string
  value: number
  netValue: number
  originalValue?: number
  interestValue?: number
  description: string
  billingType: string
  status: string
  pixTransaction?: string
  confirmedDate?: string
  paymentDate?: string
  clientPaymentDate?: string
  installmentNumber?: number
  invoiceUrl: string
  bankSlipUrl?: string
  transactionReceiptUrl?: string
  dueDate: string
  originalDueDate: string
  paymentLink?: string
  externalReference?: string
}

export interface CreateCustomerData {
  name: string
  email: string
  phone?: string
  mobilePhone?: string
  cpfCnpj?: string
}

export interface AsaasCustomerResponse {
  object: string
  id: string
  name: string
  email: string
  phone?: string
  mobilePhone?: string
  cpfCnpj?: string
  personType: string
  deleted: boolean
  additionalEmails?: string
  externalReference?: string
  notificationDisabled: boolean
  city?: string
  state?: string
  country?: string
}

// Criar cliente no Asaas
export async function createCustomer(customerData: CreateCustomerData): Promise<AsaasCustomerResponse> {
  try {
    const response = await asaasApi.post('/customers', customerData)
    return response.data
  } catch (error: any) {
    console.error('Erro ao criar cliente no Asaas:', error.response?.data || error.message)
    throw new Error('Falha ao criar cliente no Asaas')
  }
}

// Criar cobrança no Asaas
export async function createPayment(paymentData: CreatePaymentData): Promise<AsaasPaymentResponse> {
  try {
    const response = await asaasApi.post('/payments', paymentData)
    return response.data
  } catch (error: any) {
    console.error('Erro ao criar cobrança no Asaas:', error.response?.data || error.message)
    throw new Error('Falha ao criar cobrança no Asaas')
  }
}

// Verificar status do pagamento
export async function getPaymentStatus(paymentId: string): Promise<AsaasPaymentResponse> {
  try {
    const response = await asaasApi.get(`/payments/${paymentId}`)
    return response.data
  } catch (error: any) {
    console.error('Erro ao verificar pagamento no Asaas:', error.response?.data || error.message)
    throw new Error('Falha ao verificar pagamento no Asaas')
  }
}

// Criar cobrança completa para o site romântico
export async function createLoveSitePayment(
  email: string,
  coupleName: string,
  siteId: string
): Promise<{ customer: AsaasCustomerResponse; payment: AsaasPaymentResponse }> {
  
  // Criar cliente
  const customer = await createCustomer({
    name: coupleName,
    email: email,
  })

  // Criar cobrança de R$ 14,90
  const payment = await createPayment({
    customer: customer.id,
    billingType: 'UNDEFINED', // Permite qualquer forma de pagamento
    value: 14.90,
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 7 dias
    description: `Site romântico personalizado - ${coupleName}`,
    externalReference: siteId,
  })

  return { customer, payment }
}
