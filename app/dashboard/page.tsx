"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  User,
  FileText,
  Upload,
  CheckCircle,
  Clock,
  AlertCircle,
  Code,
  Palette,
  Sparkles,
  Trophy,
  LogOut,
  Users,
  UserPlus,
  Crown,
  Shield,
} from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john@email.com",
    type: "student", // student or teacher
    teamName: "Tech Warriors", // TEAM NAME
    isVerified: true,
    bioComplete: true,
    paymentVerified: false,
    competition: null as string | null,
    teamMembers: [] as any[], // Array of team members
  })

  const competitions = [
    { id: "cp", name: "Competitive Programming", icon: Code, maxMembers: 3 },
    { id: "uiux", name: "UI/UX Design", icon: Palette, maxMembers: 3 },
    { id: "poster", name: "Poster Design", icon: Sparkles, maxMembers: 2 },
    { id: "kti", name: "Karya Tulis Ilmiah", icon: FileText, maxMembers: 4 },
  ]

  const getProfileCompletion = () => {
    let completion = 0
    if (profile.isVerified) completion += 20
    if (profile.bioComplete) completion += 20
    if (profile.paymentVerified) completion += 20
    if (profile.competition) completion += 20
    // Check if team is complete (at least 1 member for individual or required members for team)
    if (profile.competition && profile.teamMembers.length >= 0) completion += 20
    return completion
  }

  const getCurrentCompetition = () => {
    return competitions.find((c) => c.id === profile.competition)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dinamik-dark via-dinamik-teal to-dinamik-dark py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header with Team Name */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-dinamik-lime to-dinamik-green flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-dinamik-dark" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-dinamik-lime">{profile.teamName}</h1>
                <p className="text-gray-400">Dashboard Tim</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Crown className="w-4 h-4 text-dinamik-lime" />
              <span className="text-gray-300">
                Ketua Tim: <span className="text-white font-semibold">{profile.name}</span>
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            className="border-dinamik-lime/20 text-dinamik-lime hover:bg-dinamik-lime/10 bg-transparent"
            onClick={() => (window.location.href = "/auth/login")}
          >
            <LogOut className="mr-2 w-4 h-4" />
            Logout
          </Button>
        </div>

        {/* Team Info Card */}
        <Card className="bg-gradient-to-br from-dinamik-green/20 to-dinamik-teal/20 backdrop-blur-sm border-dinamik-lime/30 mb-6">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-6 h-6 text-dinamik-lime" />
                  <h3 className="text-white font-bold text-xl">Informasi Tim</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-dinamik-dark/50 rounded-lg p-4">
                    <p className="text-gray-400 text-sm mb-1">Nama Tim</p>
                    <p className="text-white font-bold text-lg">{profile.teamName}</p>
                  </div>
                  <div className="bg-dinamik-dark/50 rounded-lg p-4">
                    <p className="text-gray-400 text-sm mb-1">Ketua Tim</p>
                    <p className="text-white font-bold">{profile.name}</p>
                  </div>
                  <div className="bg-dinamik-dark/50 rounded-lg p-4">
                    <p className="text-gray-400 text-sm mb-1">Total Anggota</p>
                    <p className="text-dinamik-lime font-bold text-lg">{profile.teamMembers.length + 1} orang</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Completion */}
        <Card className="bg-dinamik-dark/80 backdrop-blur-sm border-dinamik-lime/20 mb-6">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-dinamik-lime" />
              Kelengkapan Profil
            </CardTitle>
            <CardDescription className="text-gray-400">
              Lengkapi semua tahapan untuk dapat mengikuti kompetisi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-300">Progress</span>
                  <span className="text-sm text-dinamik-lime font-bold">{getProfileCompletion()}%</span>
                </div>
                <Progress value={getProfileCompletion()} className="h-2 bg-dinamik-teal/30" />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="flex items-center gap-2">
                  {profile.isVerified ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <Clock className="w-5 h-5 text-yellow-500" />
                  )}
                  <span className="text-sm text-gray-300">Email</span>
                </div>
                <div className="flex items-center gap-2">
                  {profile.bioComplete ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-500" />
                  )}
                  <span className="text-sm text-gray-300">Biodata</span>
                </div>
                <div className="flex items-center gap-2">
                  {profile.competition ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-500" />
                  )}
                  <span className="text-sm text-gray-300">Lomba</span>
                </div>
                <div className="flex items-center gap-2">
                  {profile.competition && profile.teamMembers.length >= 0 ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-500" />
                  )}
                  <span className="text-sm text-gray-300">Anggota</span>
                </div>
                <div className="flex items-center gap-2">
                  {profile.paymentVerified ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-500" />
                  )}
                  <span className="text-sm text-gray-300">Pembayaran</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Biodata Ketua */}
          <Card className="bg-dinamik-dark/80 backdrop-blur-sm border-dinamik-lime/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Crown className="w-5 h-5 text-dinamik-lime" />
                Biodata Ketua Tim
              </CardTitle>
              <CardDescription className="text-gray-400">
                {profile.bioComplete ? "Biodata sudah lengkap" : "Isi biodata lengkap sesuai juknis"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {profile.bioComplete ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                    <div>
                      <p className="text-white font-medium">Biodata Terverifikasi</p>
                      <p className="text-sm text-gray-400">Data Anda sudah lengkap dan terverifikasi</p>
                    </div>
                  </div>
                  <Link href="/dashboard/biodata">
                    <Button
                      variant="outline"
                      className="w-full border-dinamik-lime/20 text-dinamik-lime hover:bg-dinamik-lime/10 bg-transparent"
                    >
                      <User className="mr-2 w-4 h-4" />
                      Edit Biodata
                    </Button>
                  </Link>
                </div>
              ) : (
                <Link href="/dashboard/biodata">
                  <Button className="w-full bg-gradient-to-r from-dinamik-lime to-dinamik-green text-dinamik-dark font-bold">
                    <FileText className="mr-2 w-4 h-4" />
                    Isi Biodata Ketua
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>

          {/* Payment */}
          <Card className="bg-dinamik-dark/80 backdrop-blur-sm border-dinamik-lime/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Upload className="w-5 h-5 text-dinamik-lime" />
                Upload Bukti Pembayaran
              </CardTitle>
              <CardDescription className="text-gray-400">
                {profile.paymentVerified ? "Pembayaran terverifikasi" : "Upload bukti transfer"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {profile.paymentVerified ? (
                <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <div>
                    <p className="text-white font-medium">Pembayaran Terverifikasi</p>
                    <p className="text-sm text-gray-400">Pembayaran Anda sudah diverifikasi admin</p>
                  </div>
                </div>
              ) : (
                <Link href="/dashboard/payment">
                  <Button className="w-full bg-gradient-to-r from-dinamik-lime to-dinamik-green text-dinamik-dark font-bold">
                    <Upload className="mr-2 w-4 h-4" />
                    Upload Bukti
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Competition Selection */}
        {profile.bioComplete && !profile.competition && (
          <Card className="bg-dinamik-dark/80 backdrop-blur-sm border-dinamik-lime/20 mt-6">
            <CardHeader>
              <CardTitle className="text-white">Pilih Kategori Lomba</CardTitle>
              <CardDescription className="text-gray-400">
                Pilih kategori lomba yang ingin tim Anda ikuti
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {competitions.map((comp) => (
                  <Link key={comp.id} href={`/dashboard/competition/select?id=${comp.id}`}>
                    <div className="p-4 bg-gradient-to-br from-dinamik-green/20 to-dinamik-teal/20 border border-dinamik-lime/20 rounded-xl hover:border-dinamik-lime/40 transition-all cursor-pointer group">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-lg bg-dinamik-lime/20 flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                          {comp.icon && <comp.icon className="w-6 h-6 text-dinamik-lime" />}
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-medium mb-1">{comp.name}</p>
                          <p className="text-sm text-gray-400 mb-2">Klik untuk memilih</p>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-dinamik-lime" />
                            <span className="text-xs text-gray-400">Max {comp.maxMembers} anggota</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Team Members Management */}
        {profile.competition && (
          <>
            <Card className="bg-dinamik-dark/80 backdrop-blur-sm border-dinamik-lime/20 mt-6">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-dinamik-lime" />
                    Anggota Tim {profile.teamName}
                  </span>
                  <span className="text-sm text-gray-400">
                    {profile.teamMembers.length + 1}/{getCurrentCompetition()?.maxMembers || 3}
                  </span>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Kelola anggota tim Anda (maksimal {getCurrentCompetition()?.maxMembers} anggota termasuk ketua)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Ketua Tim */}
                  <div className="p-4 bg-gradient-to-br from-dinamik-lime/20 to-dinamik-green/20 border-2 border-dinamik-lime/30 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-dinamik-lime to-dinamik-green flex items-center justify-center shadow-lg">
                          <Crown className="w-6 h-6 text-dinamik-dark" />
                        </div>
                        <div>
                          <p className="text-white font-bold text-lg">{profile.name}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-dinamik-lime font-semibold text-sm">Ketua Tim</span>
                            <span className="text-gray-400 text-xs">• Founder</span>
                          </div>
                        </div>
                      </div>
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    </div>
                  </div>

                  {/* Team Members */}
                  {profile.teamMembers.map((member, index) => (
                    <div
                      key={index}
                      className="p-4 bg-dinamik-teal/20 border border-dinamik-lime/20 rounded-lg hover:border-dinamik-lime/40 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-dinamik-green/20 flex items-center justify-center border-2 border-dinamik-lime/30">
                            <User className="w-6 h-6 text-dinamik-lime" />
                          </div>
                          <div>
                            <p className="text-white font-medium text-lg">{member.name}</p>
                            <p className="text-gray-400 text-sm">Anggota {index + 1}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {member.bioComplete ? (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          ) : (
                            <Clock className="w-5 h-5 text-yellow-500" />
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                          >
                            Hapus
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Add Member Button */}
                  {profile.teamMembers.length < (getCurrentCompetition()?.maxMembers || 3) - 1 && (
                    <Link href="/dashboard/team/add">
                      <Button
                        variant="outline"
                        className="w-full border-dashed border-2 border-dinamik-lime/30 text-dinamik-lime hover:bg-dinamik-lime/10 bg-transparent py-8"
                      >
                        <UserPlus className="mr-2 w-6 h-6" />
                        <div className="text-left">
                          <div className="font-bold">Tambah Anggota Tim</div>
                          <div className="text-xs text-gray-400">
                            Maksimal {getCurrentCompetition()?.maxMembers} orang termasuk ketua
                          </div>
                        </div>
                      </Button>
                    </Link>
                  )}

                  {profile.teamMembers.length === 0 && (
                    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                      <p className="text-yellow-500 text-sm">
                        <strong>Catatan:</strong> Anda bisa mendaftar sebagai individu (hanya ketua) atau menambahkan
                        anggota tim (maksimal {getCurrentCompetition()?.maxMembers} orang termasuk ketua).
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Competition Details */}
            <Card className="bg-dinamik-dark/80 backdrop-blur-sm border-dinamik-lime/20 mt-6">
              <CardHeader>
                <CardTitle className="text-white">Lomba Anda</CardTitle>
                <CardDescription className="text-gray-400">Informasi lomba yang tim Anda ikuti</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-dinamik-lime/10 border border-dinamik-lime/20 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      {getCurrentCompetition() &&
                        (() => {
                          const comp = getCurrentCompetition()!
                          const IconComponent = comp.icon
                          return (
                            <>
                              <div className="w-12 h-12 rounded-lg bg-dinamik-lime/20 flex items-center justify-center">
                                <IconComponent className="w-6 h-6 text-dinamik-lime" />
                              </div>
                              <div>
                                <p className="text-dinamik-lime font-bold text-lg">{comp.name}</p>
                                <p className="text-gray-300 text-sm">
                                  Status:{" "}
                                  {profile.paymentVerified && profile.teamMembers.length >= 0
                                    ? "Terdaftar dan terverifikasi"
                                    : "Menunggu verifikasi pembayaran"}
                                </p>
                              </div>
                            </>
                          )
                        })()}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-dinamik-dark/50 rounded-lg p-3">
                        <p className="text-gray-400 text-xs mb-1">Tim</p>
                        <p className="text-white font-bold">{profile.teamName}</p>
                      </div>
                      <div className="bg-dinamik-dark/50 rounded-lg p-3">
                        <p className="text-gray-400 text-xs mb-1">Total Anggota</p>
                        <p className="text-white font-bold">{profile.teamMembers.length + 1} orang</p>
                      </div>
                      <div className="bg-dinamik-dark/50 rounded-lg p-3">
                        <p className="text-gray-400 text-xs mb-1">Ketua</p>
                        <p className="text-white font-bold">{profile.name}</p>
                      </div>
                      <div className="bg-dinamik-dark/50 rounded-lg p-3">
                        <p className="text-gray-400 text-xs mb-1">Status Pembayaran</p>
                        <p className="text-white font-bold">{profile.paymentVerified ? "Verified" : "Pending"}</p>
                      </div>
                    </div>
                  </div>

                  {profile.paymentVerified && (
                    <>
                      {profile.competition === "cp" ? (
                        <Link href="/dashboard/credentials">
                          <Button className="w-full bg-gradient-to-r from-dinamik-lime to-dinamik-green text-dinamik-dark font-bold">
                            <Code className="mr-2 w-4 h-4" />
                            Lihat Kredensial CP
                          </Button>
                        </Link>
                      ) : (
                        <Link href="/dashboard/upload">
                          <Button className="w-full bg-gradient-to-r from-dinamik-lime to-dinamik-green text-dinamik-dark font-bold">
                            <Upload className="mr-2 w-4 h-4" />
                            Upload Karya
                          </Button>
                        </Link>
                      )}
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  )
}
