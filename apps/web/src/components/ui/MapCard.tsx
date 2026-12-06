import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm, useWatch } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import {
  Maximize2, Minimize2, Layers, Plus, Minus, PenTool, Check, X, Undo2, RotateCcw, MapPin, Trash2, Compass,
} from 'lucide-react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import {
  computeGeoCentroid, computeLatLngAreaHa, type LatLngTuple, MAP_PARCEL_COLORS, MOUILA_CENTER, type ParcelItem, type Tone,
} from './agriShared'
import { Pill } from './UiPrimitives'
import { mapParcelSchema } from '../../helpers/formSchemas'
import type { MapParcelFormValues } from '../../types/forms'

const SENSOR_COORDS: LatLngTuple[] = [
  [-1.8678, 11.0554],
  [-1.8682, 11.0534],
  [-1.8676, 11.0578],
  [-1.8698, 11.0559],
]

function MapCanvas({
  parcels,
  selectedId,
  onSelect,
  drawMode,
  draftCoords,
  onAddDraftPoint,
  onFinishDraft,
  showLabels,
  showSensors,
  expanded,
  mapRef,
}: {
  parcels: ParcelItem[]
  selectedId: string
  onSelect: (id: string) => void
  drawMode: boolean
  draftCoords: LatLngTuple[]
  onAddDraftPoint: (pt: LatLngTuple) => void
  onFinishDraft: () => void
  showLabels: boolean
  showSensors: boolean
  expanded: boolean
  mapRef: React.MutableRefObject<L.Map | null>
}) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const satLayerRef = useRef<L.TileLayer | null>(null)
  const labelLayerRef = useRef<L.TileLayer | null>(null)
  const parcelLayerRef = useRef<L.LayerGroup | null>(null)
  const drawLayerRef = useRef<L.LayerGroup | null>(null)
  const sensorLayerRef = useRef<L.LayerGroup | null>(null)

  const drawModeRef = useRef(drawMode)
  const draftCoordsRef = useRef(draftCoords)
  const onAddDraftPointRef = useRef(onAddDraftPoint)
  const onFinishDraftRef = useRef(onFinishDraft)

  useEffect(() => {
    drawModeRef.current = drawMode
  }, [drawMode])
  useEffect(() => {
    draftCoordsRef.current = draftCoords
  }, [draftCoords])
  useEffect(() => {
    onAddDraftPointRef.current = onAddDraftPoint
  }, [onAddDraftPoint])
  useEffect(() => {
    onFinishDraftRef.current = onFinishDraft
  }, [onFinishDraft])

  // Initialisation unique de la carte Leaflet avec vue satellite permanente
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      center: MOUILA_CENTER,
      zoom: 16,
      maxZoom: 21,
      zoomControl: false,
      attributionControl: false,
    })

    // Couche satellite permanente (Google Satellite) — ajoutée une fois, jamais retirée
    satLayerRef.current = L.tileLayer('https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
      maxNativeZoom: 19,
      maxZoom: 21,
      zIndex: 1,
      crossOrigin: 'anonymous',
    })
    satLayerRef.current.addTo(map)

    parcelLayerRef.current = L.layerGroup().addTo(map)
    sensorLayerRef.current = L.layerGroup().addTo(map)
    drawLayerRef.current = L.layerGroup().addTo(map)

    map.on('click', (e: L.LeafletMouseEvent) => {
      if (!drawModeRef.current) return
      const pt: LatLngTuple = [e.latlng.lat, e.latlng.lng]
      const current = draftCoordsRef.current
      if (current.length >= 3) {
        const firstPx = map.latLngToContainerPoint(current[0])
        const clickPx = map.latLngToContainerPoint(e.latlng)
        if (firstPx.distanceTo(clickPx) < 18) {
          onFinishDraftRef.current()
          return
        }
      }
      onAddDraftPointRef.current(pt)
    })

    mapRef.current = map
    return () => {
      map.remove()
      mapRef.current = null
      satLayerRef.current = null
    }
  }, [mapRef])

  // Mise à jour de la taille lors de l'agrandissement / réduction
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    const t = setTimeout(() => map.invalidateSize(), 220)
    return () => clearTimeout(t)
  }, [expanded, mapRef])

  // Couche optionnelle des noms de lieux / routes par-dessus le satellite
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    if (labelLayerRef.current) {
      map.removeLayer(labelLayerRef.current)
      labelLayerRef.current = null
    }
    if (showLabels) {
      labelLayerRef.current = L.tileLayer('https://mt1.google.com/vt/lyrs=h&x={x}&y={y}&z={z}', {
        maxNativeZoom: 19,
        maxZoom: 21,
        zIndex: 3,
        crossOrigin: 'anonymous',
      }).addTo(map)
    }
  }, [showLabels, mapRef])

  // Rendu des polygones de parcelles
  useEffect(() => {
    const group = parcelLayerRef.current
    if (!group) return
    group.clearLayers()

    parcels.forEach((p) => {
      const palette = MAP_PARCEL_COLORS[p.tone]
      const isSelected = p.id === selectedId
      const poly = L.polygon(p.coords, {
        color: isSelected ? '#ffffff' : palette.stroke,
        weight: isSelected ? 3 : 2,
        dashArray: p.custom ? '6 4' : undefined,
        fillColor: palette.fill,
        fillOpacity: isSelected ? 0.42 : 0.25,
      })

      poly.on('click', (e) => {
        if (drawModeRef.current) return
        L.DomEvent.stopPropagation(e)
        onSelect(p.id)
      })
      poly.addTo(group)

      const center = computeGeoCentroid(p.coords)
      const badge = L.marker(center, {
        interactive: true,
        icon: L.divIcon({
          className: '',
          html: `<div style="width:26px;height:22px;border-radius:7px;display:grid;place-items:center;font-size:11px;font-weight:700;border:1.5px solid rgba(255,255,255,0.85);box-shadow:0 2px 6px rgba(0,0,0,0.45);background:${
            isSelected ? '#ffffff' : palette.badge
          };color:${isSelected ? '#161616' : '#ffffff'};transform:translate(-50%,-50%);">${p.id}</div>`,
        }),
      })
      badge.on('click', (e) => {
        if (drawModeRef.current) return
        L.DomEvent.stopPropagation(e)
        onSelect(p.id)
      })
      badge.addTo(group)
    })
  }, [parcels, selectedId, onSelect])

  // Rendu des capteurs LoRaWAN
  useEffect(() => {
    const group = sensorLayerRef.current
    if (!group) return
    group.clearLayers()
    if (!showSensors) return

    SENSOR_COORDS.forEach((coord) => {
      L.circleMarker(coord, {
        radius: 6,
        color: '#052e16',
        weight: 2,
        fillColor: '#4ade80',
        fillOpacity: 0.95,
        interactive: false,
      }).addTo(group)
    })
  }, [showSensors])

  // Rendu du tracé en cours (points + lignes reliées)
  useEffect(() => {
    const group = drawLayerRef.current
    if (!group) return
    group.clearLayers()
    if (!draftCoords.length) return

    if (draftCoords.length >= 3) {
      L.polygon(draftCoords, {
        color: '#86efac',
        weight: 1.5,
        dashArray: '5 5',
        fillColor: '#4ade80',
        fillOpacity: 0.25,
        interactive: false,
      }).addTo(group)
    }

    if (draftCoords.length >= 2) {
      L.polyline(draftCoords, {
        color: '#ffffff',
        weight: 2.5,
        interactive: false,
      }).addTo(group)
    }

    draftCoords.forEach((coord, idx) => {
      L.marker(coord, {
        interactive: false,
        icon: L.divIcon({
          className: '',
          html: `<div style="display:flex;align-items:center;gap:4px;transform:translate(-6px,-6px);">
            <span style="width:12px;height:12px;border-radius:9999px;background:${
              idx === 0 ? '#4ade80' : '#ffffff'
            };border:2px solid #052e16;box-shadow:0 1px 4px rgba(0,0,0,0.6);"></span>
            <span style="font-size:10px;font-weight:700;color:#bbf7d0;text-shadow:0 1px 3px rgba(0,0,0,0.9);">P${
              idx + 1
            }</span>
          </div>`,
        }),
      }).addTo(group)
    })
  }, [draftCoords])

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', minHeight: '100%', cursor: drawMode ? 'crosshair' : undefined }}
      className="relative z-0"
    />
  )
}

export default function MapCard({
  parcels,
  onAddParcel,
  onDeleteParcel,
}: {
  parcels: ParcelItem[]
  onAddParcel: (parcel: ParcelItem) => void
  onDeleteParcel: (id: string) => void
}) {
  const [selectedId, setSelectedId] = useState<string>('A')
  const [expanded, setExpanded] = useState(false)
  const [showLabels, setShowLabels] = useState(true)
  const [showSensors, setShowSensors] = useState(true)
  const [layerMenu, setLayerMenu] = useState(false)

  const [drawMode, setDrawMode] = useState(false)
  const [draftCoords, setDraftCoords] = useState<LatLngTuple[]>([])
  const [pendingCoords, setPendingCoords] = useState<LatLngTuple[] | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm<MapParcelFormValues>({
    defaultValues: { name: '', soil: 'Ferrallitique', tone: 'green' },
    resolver: yupResolver(mapParcelSchema),
  })
  const selectedTone = useWatch({ control, name: 'tone' })

  const mapRef = useRef<L.Map | null>(null)
  const selectedParcel = parcels.find((p) => p.id === selectedId) || parcels[0]

  const finishDraft = () => {
    if (draftCoords.length < 3) return
    setPendingCoords(draftCoords)
    setDraftCoords([])
  }

  const cancelDrawing = () => {
    setDrawMode(false)
    setDraftCoords([])
    setPendingCoords(null)
    reset()
  }

  const saveNewParcel = (formData: MapParcelFormValues) => {
    if (!pendingCoords || pendingCoords.length < 3) return
    const nextCharCode = 65 + parcels.length
    const nextId = nextCharCode <= 90 ? String.fromCharCode(nextCharCode) : `P${parcels.length + 1}`
    const statusMap: Record<Tone, string> = {
      green: 'Optimal',
      red: 'À irriguer',
      blue: 'À surveiller (Fort)',
    }
    const humMap: Record<Tone, number> = {
      green: 54,
      red: 26,
      blue: 64,
    }
    const created: ParcelItem = {
      id: nextId,
      name: formData.name.trim(),
      note: 'Parcelle délimitée par satellite',
      soil: formData.soil,
      area: computeLatLngAreaHa(pendingCoords),
      hum: humMap[formData.tone],
      status: statusMap[formData.tone],
      tone: formData.tone,
      last: "À l'instant",
      harvest: 'Déc 2024',
      coords: pendingCoords,
      custom: true,
    }
    onAddParcel(created)
    setSelectedId(created.id)
    setPendingCoords(null)
    setDrawMode(false)
    reset()
  }

  const ctrlBtn =
    'w-9 h-9 rounded-xl bg-white/95 hover:bg-white text-[#132a1e] grid place-items-center shadow-[0_2px_8px_rgba(0,0,0,0.28)] transition-all cursor-pointer active:scale-95'

  return (
    <>
      {expanded && (
        <div
          className="fixed inset-0 z-[65] bg-black/65 backdrop-blur-sm"
          onClick={() => setExpanded(false)}
        />
      )}

      <div
        className={`overflow-hidden bg-[#1a241e] select-none transition-all duration-200 ${
          expanded
            ? 'fixed inset-3 sm:inset-6 md:inset-10 z-[70] rounded-2xl shadow-2xl border border-white/20'
            : 'relative h-[360px] rounded-2xl shadow-[0_8px_32px_rgba(22,22,22,0.08)] border border-white/70'
        }`}
      >
        <MapCanvas
          parcels={parcels}
          selectedId={selectedParcel?.id || 'A'}
          onSelect={setSelectedId}
          drawMode={drawMode && !pendingCoords}
          draftCoords={pendingCoords || draftCoords}
          onAddDraftPoint={(pt) => setDraftCoords((prev) => [...prev, pt])}
          onFinishDraft={finishDraft}
          showLabels={showLabels}
          showSensors={showSensors}
          expanded={expanded}
          mapRef={mapRef}
        />

        {/* Coordonnées & Boussole */}
        <div className="pointer-events-none absolute top-3 left-14 hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-lg bg-black/55 backdrop-blur-sm text-[10px] font-mono text-[#bbf7d0] border border-white/15 z-[450]">
          <Compass size={12} className="text-[#4ade80]" />
          <span>1°52&apos;S · 11°03&apos;E · Mouila (Satellite)</span>
        </div>

        {/* Contrôles gauche : Calques, Zoom, Reset */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-[500]">
          <div className="relative">
            <button
              type="button"
              className={ctrlBtn}
              onClick={() => setLayerMenu(!layerMenu)}
              aria-label="Calques satellite"
              title="Calques satellite"
            >
              <Layers size={16} />
            </button>
            <AnimatePresence>
              {layerMenu && (
                <motion.div
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  className="absolute left-11 top-0 w-48 rounded-xl glass-modal p-2 text-xs font-medium text-[#161616] flex flex-col gap-1"
                >
                  <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#5b6b62]">
                    Calques satellite
                  </div>
                  <label className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-[#f2f7f4] cursor-pointer">
                    <span>Repères &amp; routes</span>
                    <input
                      type="checkbox"
                      checked={showLabels}
                      onChange={(e) => setShowLabels(e.target.checked)}
                      className="accent-[#84cc16]"
                    />
                  </label>
                  <label className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-[#f2f7f4] cursor-pointer">
                    <span>Capteurs LoRaWAN</span>
                    <input
                      type="checkbox"
                      checked={showSensors}
                      onChange={(e) => setShowSensors(e.target.checked)}
                      className="accent-[#84cc16]"
                    />
                  </label>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className={ctrlBtn}
            onClick={() => mapRef.current?.zoomIn()}
            aria-label="Zoom avant"
            title="Zoom avant"
          >
            <Plus size={16} />
          </button>
          <button
            type="button"
            className={ctrlBtn}
            onClick={() => mapRef.current?.zoomOut()}
            aria-label="Zoom arrière"
            title="Zoom arrière"
          >
            <Minus size={16} />
          </button>
          <button
            type="button"
            className={ctrlBtn}
            onClick={() => mapRef.current?.setView(MOUILA_CENTER, 16)}
            aria-label="Recentrer sur l'exploitation"
            title="Recentrer"
          >
            <RotateCcw size={15} />
          </button>
        </div>

        {/* Contrôles droite : Statut GPS + Tracer parcelle + Agrandir */}
        <div className="absolute top-3 right-3 flex items-center gap-2 z-[500]">
          <div className="hidden sm:flex items-center gap-1.5 bg-white/95 rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#132a1e] shadow-md">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Capteurs GPS : 8/8 actifs
          </div>

          <button
            type="button"
            onClick={() => {
              if (drawMode) {
                cancelDrawing()
              } else {
                setDrawMode(true)
                setPendingCoords(null)
              }
            }}
            className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-full text-xs font-semibold shadow-md transition-all cursor-pointer ${
              drawMode
                ? 'bg-[#dc2626] text-white hover:bg-[#b91c1c]'
                : 'btn-primary-glass'
            }`}
            title="Marquer une nouvelle parcelle sur la vue satellite"
          >
            {drawMode ? <X size={14} /> : <PenTool size={14} />}
            <span>{drawMode ? 'Quitter tracé' : 'Tracer parcelle'}</span>
          </button>

          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-label={expanded ? 'Réduire la carte' : 'Agrandir la carte'}
            title={expanded ? 'Réduire la carte' : 'Agrandir la carte'}
            className={ctrlBtn}
          >
            {expanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        </div>

        {/* Barre d'aide au tracé en cours */}
        <AnimatePresence>
          {drawMode && !pendingCoords && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute top-14 inset-x-14 mx-auto max-w-md rounded-2xl bg-[#161616]/85 backdrop-blur-md text-white px-3.5 py-2 text-xs flex flex-wrap items-center justify-between gap-2 border border-[var(--primary-border)] shadow-lg z-[500]"
            >
              <span className="flex items-center gap-1.5 text-[#ecfccb]">
                <MapPin size={14} className="text-[var(--primary)] shrink-0" />
                {draftCoords.length < 3
                  ? `Cliquez sur la carte satellite (${draftCoords.length}/3 pts)`
                  : `${draftCoords.length} points — cliquez sur P1 ou « Relier »`}
              </span>
              <div className="flex items-center gap-1.5 ml-auto">
                {draftCoords.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setDraftCoords((pts) => pts.slice(0, -1))}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-semibold cursor-pointer"
                  >
                    <Undo2 size={12} /> Annuler point
                  </button>
                )}
                {draftCoords.length >= 3 && (
                  <button
                    type="button"
                    onClick={finishDraft}
                    className="btn-primary-glass inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer"
                  >
                    <Check size={12} /> Relier
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Formulaire de finalisation de parcelle tracée */}
        <AnimatePresence>
          {pendingCoords && (
            <motion.form
              onSubmit={handleSubmit(saveNewParcel)}
              noValidate
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="glass-modal absolute inset-x-4 bottom-4 rounded-2xl p-4 text-[#161616] z-[550]"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="text-sm font-bold text-[#161616]">Nouvelle parcelle géolocalisée</h4>
                  <p className="text-[11px] text-[#4b5a52]">
                    Surface calculée : <b>{computeLatLngAreaHa(pendingCoords)}</b> · {pendingCoords.length} sommets reliés
                  </p>
                </div>
                <button
                  type="button"
                  onClick={cancelDrawing}
                  className="p-1.5 rounded-lg hover:bg-[#f2f7f4] text-[#4b5a52] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input
                  type="text"
                  {...register('name')}
                  aria-invalid={!!errors.name}
                  placeholder="Culture (ex: Cacao, Ananas...)"
                  className="glass-input h-9 px-3 rounded-xl text-xs font-medium outline-none"
                />
                <select
                  {...register('soil')}
                  className="h-9 px-2.5 rounded-lg bg-[#f2f7f4] text-xs font-medium outline-none"
                >
                  <option value="Ferrallitique">Sol Ferrallitique</option>
                  <option value="Argileux">Sol Argileux</option>
                  <option value="Sableux">Sol Sableux</option>
                  <option value="Hydromorphe">Sol Hydromorphe</option>
                </select>
                <select
                  value={selectedTone}
                  onChange={(event) => setValue('tone', event.target.value as Tone, { shouldDirty: true })}
                  className="h-9 px-2.5 rounded-lg bg-[#f2f7f4] text-xs font-medium outline-none"
                >
                  <option value="green">Statut : Optimal</option>
                  <option value="red">Statut : À irriguer</option>
                  <option value="blue">Statut : À surveiller</option>
                </select>
              </div>
              {errors.name && <p role="alert" className="mt-1 text-[11px] text-red-600">{errors.name.message}</p>}
              <div className="mt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={cancelDrawing}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#4b5a52] hover:bg-[#f2f7f4] cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="btn-primary-glass inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
                >
                  <Check size={14} /> Enregistrer la parcelle
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Carte d'information de la parcelle sélectionnée */}
        {!pendingCoords && selectedParcel && (
          <motion.div
            key={selectedParcel.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-x-3.5 bottom-3.5 rounded-2xl p-3.5 text-white bg-[#03361b]/88 backdrop-blur-md border border-white/15 shadow-xl z-[450]"
          >
            <div className="flex justify-between items-start gap-2">
              <div>
                <small className="text-[10px] font-semibold uppercase tracking-[0.7px] text-[#86efac]">
                  {selectedParcel.tone === 'red' ? 'Secteur prioritaire' : 'Parcelle sélectionnée'} · {selectedParcel.area}
                </small>
                <h4 className="mt-0.5 text-base font-semibold leading-snug">
                  Parcelle {selectedParcel.id} : {selectedParcel.name} · Mouila
                </h4>
              </div>
              <div className="flex items-center gap-1.5">
                <Pill tone={selectedParcel.tone}>{selectedParcel.status}</Pill>
                {selectedParcel.custom && (
                  <button
                    type="button"
                    onClick={() => {
                      onDeleteParcel(selectedParcel.id)
                      setSelectedId('A')
                    }}
                    title="Supprimer cette parcelle"
                    className="p-1 rounded-lg bg-white/10 hover:bg-red-500/80 text-white transition-colors cursor-pointer"
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 text-center mt-2.5 pt-2 border-t border-white/10 text-xs font-semibold">
              <div>
                <span className="block mb-0.5 text-[10px] font-medium text-[#bbf7d0]">Sol</span>
                {selectedParcel.soil}
              </div>
              <div>
                <span className="block mb-0.5 text-[10px] font-medium text-[#bbf7d0]">Humidité</span>
                {selectedParcel.hum} %
              </div>
              <div>
                <span className="block mb-0.5 text-[10px] font-medium text-[#bbf7d0]">Récolte estimée</span>
                {selectedParcel.harvest || 'Nov 2024'}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </>
  )
}
