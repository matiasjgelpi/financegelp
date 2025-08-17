"use client"

interface Transaction {
  id: string
  type: 'income' | 'expense'
  amount: number
  category: string
  account: string
  description: string
  date: Date
}

interface CategoryChartProps {
  transactions: Transaction[]
}

export function CategoryChart({ transactions }: CategoryChartProps) {
  const expenseTransactions = transactions.filter(t => t.type === 'expense')
  
  if (expenseTransactions.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-gray-400">
        No hay gastos en este período
      </div>
    )
  }

  const categoryTotals = expenseTransactions.reduce((acc, transaction) => {
    acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount
    return acc
  }, {} as Record<string, number>)

  const sortedCategories = Object.entries(categoryTotals)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)

  const maxAmount = Math.max(...sortedCategories.map(([,amount]) => amount))

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-blue-500', 'bg-purple-500']

  return (
    <div className="space-y-4">
      {sortedCategories.map(([category, amount], index) => (
        <div key={category} className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">{category}</span>
            <span className="text-sm text-gray-400">{formatCurrency(amount)}</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${colors[index % colors.length]}`}
              style={{ width: `${(amount / maxAmount) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
