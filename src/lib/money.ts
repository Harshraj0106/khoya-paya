const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export const rupees = (n: number) => inr.format(n)

export const percentOff = (price: number, mrp: number) => Math.round((1 - price / mrp) * 100)
