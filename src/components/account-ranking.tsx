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

interface AccountRankingProps {
  transactions: Transaction[]
  type: 'balance' | 'income' | 'expenses'
}

export function AccountRanking({ transactions, type }: AccountRankingProps) {
  if (transactions.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-gray-400">
        No hay datos disponibles para este período
      </div>
    )
  }

  const accountData = transactions.reduce((acc, transaction) => {
    if (!acc[transaction.account]) {
      acc[transaction.account] = { income: 0, expenses: 0, balance: 0 }
    }
    
    if (transaction.type === 'income') {
      acc[transaction.account].income += transaction.amount
    } else {
      acc[transaction.account].expenses += transaction.amount
    }
    
    acc[transaction.account].balance = acc[transaction.account].income - acc[transaction.account].expenses
    
    return acc
  }, {} as Record<string, { income: number; expenses: number; balance: number }>)

  const sortedAccounts = Object.entries(accountData)
    .sort(([,a], [,b]) => {
      switch (type) {
        case 'income':
          return b.income - a.income
        case 'expenses':
          return b.expenses - a.expenses
        case 'balance':
        default:
          return b.balance - a.balance
      }
    })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const getValue = (data: { income: number; expenses: number; balance: number }) => {
    switch (type) {
      case 'income':
        return data.income
      case 'expenses':
        return data.expenses
      case 'balance':
      default:
        return data.balance
    }
  }

  const getColor = (value: number) => {
    if (type === 'expenses') return 'text-red-500'
    if (type === 'income') return 'text-green-500'
    return value >= 0 ? 'text-green-500' : 'text-red-500'
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-end text-xs text-gray-400 mb-4">
        <label className="flex items-center gap-2">
          <input type="checkbox" className="rounded" />
          Ocultar cuentas con $0
        </label>
      </div>
      
      {sortedAccounts.map(([account, data], index) => {
        const value = getValue(data)
        return (
          <div key={account} className="flex items-center justify-between py-2 border-b border-gray-800 last:border-b-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-sm font-medium">
                {index + 1}
              </div>
              <span className="font-medium">{account}</span>
            </div>
            <span className={`font-medium ${getColor(value)}`}>
              {formatCurrency(value)}
            </span>
          </div>
        )
      })}
    </div>
  )
}
