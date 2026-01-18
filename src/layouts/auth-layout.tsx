import { Outlet } from "react-router-dom"
import { motion } from "framer-motion"

export function AuthLayout() {
  return (
    <div className="min-h-screen flex">
      {/* Left side - Background Image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="hidden lg:flex lg:flex-1 bg-cover bg-center relative"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary/60 backdrop-blur-sm" />
        <div className="relative z-10 flex flex-col justify-between p-12 text-white">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <span className="text-white font-bold text-xl">RB</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold">Rain Bird Brasil</h1>
                <p className="text-sm text-white/80">Sistema de Pedidos</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-4">
              Gerencie seus pedidos
              <br />
              de forma inteligente
            </h2>
            <p className="text-lg text-white/90 max-w-md">
              Sistema completo para gestão de produtos, clientes e pedidos.
              Simplifique seu fluxo de trabalho.
            </p>
          </div>

          <div className="text-sm text-white/60">
            © 2024 Rain Bird Corporation. Todos os direitos reservados.
          </div>
        </div>
      </motion.div>

      {/* Right side - Auth Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full max-w-md"
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  )
}
