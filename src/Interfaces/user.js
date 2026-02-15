export const createUser = ({ fullName, email, phone, company }) => ({
  id: crypto.randomUUID(),
  fullName: fullName.trim(),
  email: email.trim(),
  phone: phone.trim(),
  company: company.trim(),
  createdAt: new Date().toISOString(),
})
