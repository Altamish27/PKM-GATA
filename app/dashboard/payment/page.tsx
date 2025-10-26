"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Upload, FileImage, Copy, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function PaymentPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [copied, setCopied] = useState(false)

  const bankInfo = {
    bank: "Bank BCA",
    accountNumber: "1234567890",
    accountName: "DINAMIK 2025",
    amount: "150000",
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Upload payment proof:", selectedFile)
    window.location.href = "/dashboard"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dinamik-dark via-dinamik-teal to-dinamik-dark py-20 px-4">
      <div className="container mx-auto max-w-3xl">
        <Link href="/dashboard">
          <Button
            variant="outline"
            className="mb-6 border-dinamik-lime/20 text-dinamik-lime hover:bg-dinamik-lime/10 bg-transparent"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Kembali ke Dashboard
          </Button>
        </Link>

        <div className="grid grid-cols-1 gap-6">
          {/* Payment Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Card className="bg-dinamik-dark/80 backdrop-blur-sm border-dinamik-lime/20">
              <CardHeader>
                <CardTitle className="text-white">Informasi Pembayaran</CardTitle>
                <CardDescription className="text-gray-400">Transfer ke rekening berikut</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="p-4 bg-dinamik-lime/10 border border-dinamik-lime/20 rounded-lg">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Bank</span>
                      <span className="text-white font-bold">{bankInfo.bank}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">No. Rekening</span>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-bold font-mono">{bankInfo.accountNumber}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleCopy(bankInfo.accountNumber)}
                          className="h-8 w-8 p-0 text-dinamik-lime hover:bg-dinamik-lime/10"
                        >
                          {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Atas Nama</span>
                      <span className="text-white font-bold">{bankInfo.accountName}</span>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-dinamik-lime/20">
                      <span className="text-gray-300">Jumlah Transfer</span>
                      <span className="text-dinamik-lime font-bold text-xl">Rp {bankInfo.amount}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                  <p className="text-yellow-500 text-sm">
                    <strong>Penting:</strong> Transfer sesuai dengan nominal yang tertera. Jangan lupa simpan bukti
                    transfer untuk di-upload.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Upload Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="bg-dinamik-dark/80 backdrop-blur-sm border-dinamik-lime/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Upload className="w-6 h-6 text-dinamik-lime" />
                  Upload Bukti Pembayaran
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Upload bukti transfer dalam format JPG, PNG, atau PDF
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="payment-proof" className="text-gray-300">
                      Bukti Pembayaran *
                    </Label>
                    <div className="mt-2">
                      <div className="flex items-center justify-center w-full">
                        <label
                          htmlFor="payment-proof"
                          className="flex flex-col items-center justify-center w-full h-64 border-2 border-dinamik-lime/20 border-dashed rounded-lg cursor-pointer bg-dinamik-teal/20 hover:bg-dinamik-teal/30 transition-colors"
                        >
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            {selectedFile ? (
                              <>
                                <FileImage className="w-12 h-12 mb-4 text-dinamik-lime" />
                                <p className="mb-2 text-sm text-white font-medium">{selectedFile.name}</p>
                                <p className="text-xs text-gray-400">
                                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                                </p>
                              </>
                            ) : (
                              <>
                                <Upload className="w-12 h-12 mb-4 text-gray-500" />
                                <p className="mb-2 text-sm text-gray-300">
                                  <span className="font-semibold">Klik untuk upload</span> atau drag and drop
                                </p>
                                <p className="text-xs text-gray-400">PNG, JPG, atau PDF (Max. 5MB)</p>
                              </>
                            )}
                          </div>
                          <Input
                            id="payment-proof"
                            type="file"
                            className="hidden"
                            accept="image/*,.pdf"
                            onChange={handleFileChange}
                            required
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Link href="/dashboard" className="flex-1">
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full border-dinamik-lime/20 text-white hover:bg-dinamik-lime/10 bg-transparent"
                      >
                        Batal
                      </Button>
                    </Link>
                    <Button
                      type="submit"
                      disabled={!selectedFile}
                      className="flex-1 bg-gradient-to-r from-dinamik-lime to-dinamik-green text-dinamik-dark font-bold disabled:opacity-50"
                    >
                      <Upload className="mr-2 w-4 h-4" />
                      Upload Bukti
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
