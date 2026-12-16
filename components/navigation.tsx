"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Sun, Moon, Menu, X, User as UserIcon, LogOut, Vote, BarChart3, Home, Shield, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import type { Page } from "@/app/page"
import type { User as UserType } from "@/hooks/use-api-data"
import { ImprovedNotificationPanel } from "@/components/improved-notification-panel"
import { ProfilePhotoUpload } from "@/components/profile-photo-upload"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface NavigationProps {
  currentPage: Page
  setCurrentPage: (page: Page) => void
  currentUser: UserType | null
  theme: "light" | "dark"
  toggleTheme: () => void
  onLogout: () => void
  isSuperAdmin: boolean // Added isSuperAdmin prop
}

export function Navigation({
  currentPage,
  setCurrentPage,
  currentUser,
  theme,
  toggleTheme,
  onLogout,
  isSuperAdmin,
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { id: "home" as Page, label: "Accueil", icon: Home },
    { id: "vote" as Page, label: "Voter", icon: Vote, requiresAuth: true },
    { id: "results" as Page, label: "Résultats", icon: BarChart3 },
    { id: "admin" as Page, label: "Administration", icon: Shield, requiresAdmin: true },
  ]

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      aria-label="Navigation principale"
      className="sticky top-0 z-50 border-b border-border/70 bg-background/95 shadow-[0_8px_30px_-24px_rgba(15,23,42,0.35)] backdrop-blur-2xl"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[4.5rem] items-center justify-between md:h-[5rem]">
          {/* Logo */}
          <motion.button
            onClick={() => setCurrentPage("home")}
            aria-label="BANKASS AWARDS, accueil"
            className="group flex min-h-11 items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Logo SVG professionnel */}
            <motion.span className="flex items-center" whileHover={{ y: -1 }} transition={{ type: "spring", stiffness: 420, damping: 18 }}>
            <img
              src="/logo-modern.svg" 
              alt="Bankass Awards" 
              className="h-10 w-auto sm:h-11"
            />
            </motion.span>
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 rounded-full border border-border/70 bg-card/75 p-1 shadow-sm shadow-foreground/[0.025] md:flex">
            {navItems.map((item) => {
              if (item.requiresAuth && !currentUser) return null
              if (item.requiresAdmin && !isSuperAdmin) return null
              const isActive = currentPage === item.id
              return (
                <motion.button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative isolate rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  } ${item.requiresAdmin ? "text-amber-600 dark:text-amber-400" : ""}`}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span className="flex items-center gap-2">
                    <motion.span
                      className={`inline-flex ${isActive ? "text-primary" : ""}`}
                      whileHover={{ y: -2, scale: 1.12, rotate: item.id === "results" ? 3 : -3 }}
                      transition={{ type: "spring", stiffness: 460, damping: 15 }}
                    >
                      <item.icon aria-hidden="true" className="h-[1.05rem] w-[1.05rem]" strokeWidth={2} />
                    </motion.span>
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className={`absolute inset-0 -z-10 rounded-full shadow-sm ${item.requiresAdmin ? "bg-amber-500/10" : "bg-primary/15"}`}
                      transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
                    />
                  )}
                </motion.button>
              )
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Notifications - seulement pour les utilisateurs connectés */}
            {currentUser && (
              <ImprovedNotificationPanel userId={currentUser.id} />
            )}
            
            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              type="button"
              aria-label={theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"}
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-border/80 bg-card text-muted-foreground shadow-sm transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-foreground"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
            >
              <AnimatePresence mode="wait">
                {theme === "dark" ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                  >
                    <Sun aria-hidden="true" className="h-[1.1rem] w-[1.1rem] text-primary transition-transform duration-500 group-hover:rotate-45" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                  >
                    <Moon aria-hidden="true" className="h-[1.1rem] w-[1.1rem] text-secondary transition-transform duration-500 group-hover:-rotate-12" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* User Menu / Auth Button */}
            {currentUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div className="relative">
                    <ProfilePhotoUpload
                      currentPhoto={(currentUser as any).profilePhoto}
                      userId={currentUser.id}
                      onPhotoUpdate={(photoUrl) => {
                        // Mettre à jour la photo de profil de l'utilisateur
                        (currentUser as any).profilePhoto = photoUrl
                      }}
                      size="sm"
                      showUploadButton={false}
                    />
                    
                    {/* Badge admin */}
                    {isSuperAdmin && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-amber-500 rounded-full flex items-center justify-center">
                        <Shield className="w-2.5 h-2.5 text-white" />
                      </div>
                    )}
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-3 py-2">
                    <p className="font-semibold flex items-center gap-2">
                      {currentUser.name}
                      {isSuperAdmin && <Shield className="w-4 h-4 text-amber-500" />}
                    </p>
                    <p className="text-sm text-muted-foreground">{currentUser.email}</p>
                    {isSuperAdmin && <p className="text-xs text-amber-500 font-medium mt-1">Super Administrateur</p>}
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setCurrentPage("profile")}>
                    <UserIcon className="w-4 h-4 mr-2" />
                    Mon Profil
                  </DropdownMenuItem>
                  {isSuperAdmin && (
                    <DropdownMenuItem onClick={() => setCurrentPage("admin")} className="text-amber-500">
                      <Shield className="w-4 h-4 mr-2" />
                      Administration
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={onLogout} className="text-destructive">
                    <LogOut className="w-4 h-4 mr-2" />
                    Déconnexion
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                onClick={() => setCurrentPage("auth")}
                className="group hidden h-11 rounded-full bg-foreground px-6 text-background shadow-[0_5px_14px_-8px_rgba(15,23,42,0.75)] transition-all hover:-translate-y-0.5 hover:bg-foreground/90 hover:shadow-md sm:flex"
              >
                Connexion
                <ArrowUpRight aria-hidden="true" className="ml-1.5 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            )}

            {/* Mobile Menu Toggle */}
            <motion.button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-card text-foreground transition-colors hover:bg-muted md:hidden"
              whileTap={{ scale: 0.95 }}
            >
              {mobileMenuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border/50 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => {
                if (item.requiresAuth && !currentUser) return null
                if (item.requiresAdmin && !isSuperAdmin) return null
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setCurrentPage(item.id)
                      setMobileMenuOpen(false)
                    }}
                    aria-current={currentPage === item.id ? "page" : undefined}
                    className={`flex min-h-12 w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors ${
                      currentPage === item.id
                        ? item.requiresAdmin
                          ? "bg-amber-500/10 text-amber-500"
                          : "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted"
                    }`}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.span
                      className="inline-flex"
                      whileHover={{ y: -2, scale: 1.1, rotate: item.id === "results" ? 3 : -3 }}
                      transition={{ type: "spring", stiffness: 460, damping: 15 }}
                    >
                      <item.icon aria-hidden="true" className="h-5 w-5" strokeWidth={2} />
                    </motion.span>
                    {item.label}
                  </motion.button>
                )
              })}
              {!currentUser && (
                <Button
                  onClick={() => {
                    setCurrentPage("auth")
                    setMobileMenuOpen(false)
                  }}
                  className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground"
                >
                  Connexion
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
