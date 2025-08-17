"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, X } from 'lucide-react'

interface Transaction {
  type: 'income' | 'expense'
  amount: number
  category: string
  account: string
  description: string
  date: Date
  isRecurring?: boolean
}

interface AddTransactionDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddTransaction: (transaction: Transaction) => void
}

const categories = {
  income: ["Salario", "Freelance", "Inversiones", "Bonos", "Otros ingresos"],
  expense: ["Alimentación", "Transporte", "Entretenimiento", "Servicios", "Salud", "Compras", "Educación", "Otros gastos"]
}

const accounts = ["Cuenta Corriente", "Caja de Ahorro", "Efectivo", "Tarjeta de Crédito", "Mercado Pago", "Sin cuenta"]

export function AddTransactionDialog({ open, onOpenChange, onAddTransaction }: AddTransactionDialogProps) {
  const [activeTab, setActiveTab] = useState("transactions")
  const [type, setType] = useState<'income' | 'expense'>('expense')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [account, setAccount] = useState('Sin cuenta')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [isRecurring, setIsRecurring] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!amount || !category) return

    onAddTransaction({
      type,
      amount: parseFloat(amount),
      category,
      account,
      description,
      date: new Date(date),
      isRecurring
    })

    // Reset form
    setAmount('')
    setCategory('')
    setAccount('Sin cuenta')
    setDescription('')
    setDate(new Date().toISOString().split('T')[0])
    setIsRecurring(false)
    onOpenChange(false)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-gray-900 border-gray-700 text-white max-w-lg">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div>
            <DialogTitle className="text-xl font-semibold">Nueva Transacción</DialogTitle>
            <p className="text-sm text-gray-400 mt-1">
              Agrega una nueva transacción o inversión a tu cuenta
            </p>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => onOpenChange(false)}
            className="h-6 w-6 p-0 hover:bg-gray-800"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-gray-800 mb-6">
            <TabsTrigger 
              value="transactions" 
              className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
            >
              Transacciones
            </TabsTrigger>
            <TabsTrigger value="investments" disabled className="opacity-50">
              Inversiones
            </TabsTrigger>
            <TabsTrigger value="coming-soon" disabled className="opacity-50">
              <div className="flex items-center gap-1">
                Pronto
                <Badge variant="secondary" className="text-xs px-1 py-0">
                  Pronto
                </Badge>
              </div>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="transactions">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Fecha */}
              <div className="space-y-2">
                <Label htmlFor="date" className="text-sm font-medium">Fecha</Label>
                <div className="relative">
                  <Input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="bg-gray-800 border-gray-600 text-white pr-10"
                    required
                  />
                  <CalendarDays className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
                <p className="text-xs text-gray-400">{formatDate(date)}</p>
              </div>

              {/* Descripción */}
              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-medium">Descripción</Label>
                <Input
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Descripción de la transacción"
                  className="bg-gray-800 border-gray-600 text-white placeholder:text-gray-500"
                />
              </div>

              {/* Monto */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Monto</Label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="bg-gray-800 border-gray-600 text-white flex-1"
                    required
                  />
                  <Select defaultValue="ARS-OFI">
                    <SelectTrigger className="bg-gray-800 border-gray-600 w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-600">
                      <SelectItem value="ARS-OFI">
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-gray-700 px-1 rounded">AR</span>
                          ARS-OFI
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Categoría */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Categoría</Label>
                <Select value={category} onValueChange={setCategory} required>
                  <SelectTrigger className="bg-gray-800 border-gray-600">
                    <SelectValue placeholder="Seleccionar categoría" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    {categories[type].map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Tipo */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Tipo</Label>
                <Select value={type} onValueChange={(value: 'income' | 'expense') => {
                  setType(value)
                  setCategory('') // Reset category when type changes
                }}>
                  <SelectTrigger className="bg-gray-800 border-gray-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    <SelectItem value="expense">Gasto</SelectItem>
                    <SelectItem value="income">Ingreso</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Recurrente */}
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="recurring" 
                  checked={isRecurring}
                  onCheckedChange={setIsRecurring}
                  className="border-gray-600 data-[state=checked]:bg-green-600"
                />
                <Label htmlFor="recurring" className="text-sm font-medium">
                  Es una transacción recurrente
                </Label>
              </div>

              {/* Cuenta */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Cuenta</Label>
                <Select value={account} onValueChange={setAccount}>
                  <SelectTrigger className="bg-gray-800 border-gray-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    {accounts.map((acc) => (
                      <SelectItem key={acc} value={acc}>{acc}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Botón Submit */}
              <Button 
                type="submit" 
                className="w-full bg-green-600 hover:bg-green-700 text-black font-medium py-3 mt-6"
              >
                Guardar Transacción
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="investments">
            <div className="flex items-center justify-center h-32 text-gray-400">
              Funcionalidad de inversiones próximamente
            </div>
          </TabsContent>

          <TabsContent value="coming-soon">
            <div className="flex items-center justify-center h-32 text-gray-400">
              Nuevas funcionalidades próximamente
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
