"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarDays, Plus, TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import { AddTransactionDialog } from "@/components/add-transaction-dialog"
import { CategoryChart } from "@/components/category-chart"
import { AccountRanking } from "@/components/account-ranking"

interface Transaction {
  id: string
  type: 'income' | 'expense'
  amount: number
  category: string
  account: string
  description: string
  date: Date
}

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [selectedPeriod, setSelectedPeriod] = useState("6 meses")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString()
    }
    setTransactions(prev => [...prev, newTransaction])
  }

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = totalIncome - totalExpenses

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 2
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Evolución de tus finanzas</h1>
            <p className="text-gray-400 mt-1">Resumen unificado en Pesos (ARS)</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="bg-gray-800 text-gray-300">
              AR ARS-OFI
            </Badge>
            <Button 
              onClick={() => setIsDialogOpen(true)}
              className="bg-green-600 hover:bg-green-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Agregar Transacción
            </Button>
          </div>
        </div>

        {/* Period Selector */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {["3 meses", "6 meses", "12 meses"].map((period) => (
              <Button
                key={period}
                variant={selectedPeriod === period ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedPeriod(period)}
                className={selectedPeriod === period ? "bg-green-600 hover:bg-green-700" : ""}
              >
                {period}
              </Button>
            ))}
          </div>
          <div className="text-sm text-gray-400">
            Mar 25 - Ago 25
          </div>
        </div>

        {/* Main Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Ingresos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">
                {formatCurrency(totalIncome)}
              </div>
              <div className="w-full h-1 bg-gray-800 rounded-full mt-4">
                <div className="h-full bg-green-500 rounded-full" style={{ width: '100%' }} />
              </div>
              <div className="text-xs text-gray-500 mt-2">Mar 25 - Ago 25</div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400 flex items-center gap-2">
                <TrendingDown className="w-4 h-4" />
                Gastos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-500">
                {formatCurrency(totalExpenses)}
              </div>
              <div className="w-full h-1 bg-gray-800 rounded-full mt-4">
                <div className="h-full bg-red-500 rounded-full" style={{ width: totalExpenses > 0 ? '100%' : '0%' }} />
              </div>
              <div className="text-xs text-gray-500 mt-2">Mar 25 - Ago 25</div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400 flex items-center gap-2">
                <Wallet className="w-4 h-4" />
                Balance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${balance >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {formatCurrency(balance)}
              </div>
              <div className="w-full h-1 bg-gray-800 rounded-full mt-4">
                <div 
                  className={`h-full rounded-full ${balance >= 0 ? 'bg-green-500' : 'bg-red-500'}`} 
                  style={{ width: '100%' }} 
                />
              </div>
              <div className="text-xs text-gray-500 mt-2">Mar 25 - Ago 25</div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Categories Summary */}
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Resumen de Categorías</CardTitle>
                <p className="text-sm text-gray-400">ago 01 - ago 31, 2025</p>
              </div>
              <Button variant="ghost" size="sm" className="text-gray-400">
                <CalendarDays className="w-4 h-4 mr-2" />
                ago 01, 2025 - ago 31, 2025
              </Button>
            </CardHeader>
            <CardContent>
              <CategoryChart transactions={transactions} />
            </CardContent>
          </Card>

          {/* Account Ranking */}
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <CardTitle className="text-lg">Ranking de Cuentas</CardTitle>
                <div className="w-4 h-4 rounded-full bg-gray-600 flex items-center justify-center text-xs">
                  ?
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant="secondary" className="bg-gray-800 text-gray-300">
                  AR ARS-OFI
                </Badge>
                <Button variant="ghost" size="sm" className="text-gray-400">
                  <CalendarDays className="w-4 h-4 mr-2" />
                  ago 01, 2025 - ago 31, 2025
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="balance" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-gray-800">
                  <TabsTrigger value="balance" className="data-[state=active]:bg-green-600">
                    Balance
                  </TabsTrigger>
                  <TabsTrigger value="income">Ingresos</TabsTrigger>
                  <TabsTrigger value="expenses">Gastos</TabsTrigger>
                </TabsList>
                <TabsContent value="balance" className="mt-4">
                  <AccountRanking transactions={transactions} type="balance" />
                </TabsContent>
                <TabsContent value="income" className="mt-4">
                  <AccountRanking transactions={transactions} type="income" />
                </TabsContent>
                <TabsContent value="expenses" className="mt-4">
                  <AccountRanking transactions={transactions} type="expenses" />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>

      <AddTransactionDialog 
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onAddTransaction={addTransaction}
      />
    </div>
  )
}
