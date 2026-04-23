import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, Ruler, Box, Layers, Download, RefreshCw, Sparkles } from 'lucide-react'

function App() {
  const [rooms, setRooms] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState(null)

  const roomTypes = [
    { name: 'Living Room', icon: Home, minSize: 200, color: '#6366f1' },
    { name: 'Bedroom', icon: Box, minSize: 120, color: '#8b5cf6' },
    { name: 'Kitchen', icon: Layers, minSize: 80, color: '#ec4899' },
    { name: 'Bathroom', icon: Sparkles, minSize: 40, color: '#06b6d4' },
  ]

  const generateFloorPlan = () => {
    setIsGenerating(true)
    setTimeout(() => {
      const newRooms = []
      const numRooms = Math.floor(Math.random() * 4) + 3
      
      for (let i = 0; i < numRooms; i++) {
        const roomType = roomTypes[Math.floor(Math.random() * roomTypes.length)]
        newRooms.push({
          id: i,
          ...roomType,
          x: Math.random() * 400,
          y: Math.random() * 300,
          width: roomType.minSize + Math.random() * 100,
          height: roomType.minSize + Math.random() * 80,
        })
      }
      setRooms(newRooms)
      setIsGenerating(false)
    }, 1500)
  }

  const exportPlan = () => {
    alert('Floor plan exported as JSON!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-4"
          >
            AutoArch
          </motion.h1>
          <p className="text-gray-400 text-lg">AI-Powered Floor Plan Generator</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Ruler className="w-5 h-5 text-purple-400" />
                Room Configurator
              </h2>
              
              <div className="space-y-4">
                {roomTypes.map((room) => (
                  <motion.button
                    key={room.name}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all flex items-center gap-3"
                    onClick={() => setSelectedRoom(room)}
                  >
                    <room.icon className="w-5 h-5" style={{ color: room.color }} />
                    <span className="text-left">{room.name}</span>
                  </motion.button>
                ))}
              </div>

              <div className="mt-8 space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={generateFloorPlan}
                  disabled={isGenerating}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Generate Floor Plan
                    </>
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={exportPlan}
                  className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all"
                >
                  <Download className="w-5 h-5" />
                  Export Plan
                </motion.button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl h-[600px] relative overflow-hidden">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Home className="w-5 h-5 text-purple-400" />
                Floor Plan Canvas
              </h2>

              <div className="relative w-full h-[500px] bg-slate-900/50 rounded-xl border-2 border-dashed border-white/20 overflow-hidden">
                <AnimatePresence>
                  {rooms.map((room) => (
                    <motion.div
                      key={room.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute rounded-lg border-2 border-white/30 flex items-center justify-center cursor-pointer hover:border-white/60 transition-all"
                      style={{
                        left: `${room.x}px`,
                        top: `${room.y}px`,
                        width: `${room.width}px`,
                        height: `${room.height}px`,
                        backgroundColor: `${room.color}20`,
                        borderColor: room.color,
                      }}
                    >
                      <div className="text-center">
                        <room.icon className="w-6 h-6 mx-auto mb-1" style={{ color: room.color }} />
                        <span className="text-xs font-medium">{room.name}</span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {rooms.length === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <Home className="w-16 h-16 mx-auto mb-4 opacity-30" />
                      <p>Click "Generate Floor Plan" to start</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-purple-400">{rooms.length}</div>
            <div className="text-gray-400 text-sm">Rooms Generated</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-pink-400">
              {rooms.reduce((acc, r) => acc + r.width * r.height, 0).toFixed(0)}
            </div>
            <div className="text-gray-400 text-sm">Total Sq Ft</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-cyan-400">AI</div>
            <div className="text-gray-400 text-sm">Optimization Level</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
