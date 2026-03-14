import { useState, useEffect, useCallback, useRef } from 'react'
import { doc, setDoc, onSnapshot } from 'firebase/firestore'
import {
  signInWithPopup,
  signOut as fbSignOut,
  onAuthStateChanged,
} from 'firebase/auth'
import { db, auth, provider } from '../firebase'

// ── Default data seeded with Ondřej's info ──────────────────────────────
const mkId = () => Math.random().toString(36).slice(2, 9)

export const DEFAULT_DATA = {
  profile: {
    name:      'Ondřej Štětka',
    position:  'Sales',
    company:   'Trikaya Project Management',
    startDate: '2026-03-17',
    boss1:     'Martin Medek – Interim CEO',
    boss2:     'Jakub Cipra – Interim CCO',
    teamSize:  '5',
  },
  goals: {
    m3: '- Poznat tým a klíčové stakeholdery\n- Nastavit spolupráci v rámci sales týmu\n- Definovat jasné KPIs s oběma nadřízenými\n- Pochopit obchodní procesy a pipeline Trikaya',
    m6: '- Zvýšit sales výsledky o 15 %\n- Postavit nový obchodní proces\n- Stabilizovat a motivovat tým\n- Uzavřít první velký deal',
    y1: '- Dosáhnout dohodnutých KPIs (revenue, aktivity)\n- Mít fungující a výkonný tým\n- Být viděn jako spolehlivý lídr\n- Připravit sales strategii na další rok',
    y3: '- Zdvojnásobit obrat Trikaya\n- Vybudovat high-performance sales tým\n- Transformovat obchodní model\n- Expandovat do nových segmentů',
  },
  kpis: [
    { id: mkId(), label: 'Poznáno členů týmu',   value: 0, max: 5,  color: '#1a56db' },
    { id: mkId(), label: 'Stakeholder meetings',  value: 0, max: 10, color: '#7c3aed' },
    { id: mkId(), label: 'Quick wins dokončeny',  value: 0, max: 5,  color: '#16a34a' },
    { id: mkId(), label: 'KPIs definovány s šéfy',value: 0, max: 2,  color: '#f97316' },
  ],
  stakeholders: [
    { id: mkId(), name: 'Martin Medek',    typ: 'šéf',    needThem: 'Očekávání na 3/6/12M, KPIs, pravidelné 1:1',              needMe: 'Pravidelné výstupy, sales dashboard',  when: '1. týden', done: false },
    { id: mkId(), name: 'Jakub Cipra',     typ: 'šéf',    needThem: 'CCO perspektiva, obchodní strategie, nastavení KPIs',      needMe: 'Sales aktivity, výsledky a pipeline', when: '1. týden', done: false },
    { id: mkId(), name: 'Tým (5 lidí)',    typ: 'tým',    needThem: 'Zodpovědnosti, výzvy, co od mě očekávají',                  needMe: 'Jasné vedení, podpora, důvěra',        when: '1. měsíc', done: false },
    { id: mkId(), name: 'Klíčoví klienti', typ: 'klient', needThem: 'Pochopení potřeb a spokojenosti vs konkurence',             needMe: 'Kontinuita péče, nová hodnota',        when: '2. měsíc', done: false },
  ],
  checklists: {
    'm1-check': [
      { id: mkId(), text: 'Chodím na meetingy jako pozorovatel', done: false },
      { id: mkId(), text: 'Připravit seznam otázek pro všechny', done: false },
      { id: mkId(), text: 'Kickoff meeting s celým týmem – vzájemné představení', done: false },
      { id: mkId(), text: '1:1 s každým členem týmu (5 schůzek)', done: false },
      { id: mkId(), text: '1:1 s Martinem Medkem – očekávání a KPIs', done: false },
      { id: mkId(), text: '1:1 s Jakubem Ciprou – CCO perspektiva', done: false },
    ],
    'learn-business': [
      { id: mkId(), text: 'Zmapovat trh, konkurenci, zákazníky, produkty Trikaya', done: false },
      { id: mkId(), text: 'Pochopit obchodní proces a pipeline',                    done: false },
      { id: mkId(), text: 'Porozumět P&L a finančním cílům',                       done: false },
      { id: mkId(), text: 'Poznat produktové portfolio a USP Trikaya',              done: false },
      { id: mkId(), text: 'Projít existující data a CRM',                           done: false },
    ],
    'learn-culture': [
      { id: mkId(), text: 'Jak se zde rozhoduje?',                                          done: false },
      { id: mkId(), text: 'Jaké jsou klíčové hodnoty a žijeme je?',                        done: false },
      { id: mkId(), text: 'Jak funguje komunikace (formální vs neformální)?',               done: false },
      { id: mkId(), text: 'Dynamika mezi Martinem (CEO) a Jakubem (CCO)?',                 done: false },
    ],
    'learn-people': [
      { id: mkId(), text: 'Zodpovědnosti + pravomoci každého v týmu',  done: false },
      { id: mkId(), text: 'Co očekávají ode mě jako nového kolegy',    done: false },
      { id: mkId(), text: 'Motivace, kariérní cíle, koníčky každého',  done: false },
      { id: mkId(), text: 'Jak by ideálně chtěli nastavit spolupráci', done: false },
      { id: mkId(), text: 'Kde vidí největší výzvy v týmu',            done: false },
    ],
    'learn-questions': [
      { id: mkId(), text: 'Co vnímáš jako největší příležitost pro růst?',     done: false },
      { id: mkId(), text: 'Jaké jsou největší výzvy interní a externí?',       done: false },
      { id: mkId(), text: 'Start / Stop / Continue – proč?',                   done: false },
      { id: mkId(), text: 'Co bych měl vědět, než mi to někdo řekne?',         done: false },
      { id: mkId(), text: 'Kde vidíš největší příležitost v mé roli?',         done: false },
    ],
    'qw-full': [
      { id: mkId(), text: 'Vyřešit jeden konkrétní problém, který tým trápí', done: false },
      { id: mkId(), text: 'Uzavřít deal, který byl ve vzduchu',               done: false },
      { id: mkId(), text: 'Zlepšit jeden prodejní proces',                    done: false },
    ],
    'lt-list': [
      { id: mkId(), text: 'Transformace sales procesu a kultury',  done: false },
      { id: mkId(), text: 'Nová sales strategie',                   done: false },
      { id: mkId(), text: 'Budování high-performance týmu',         done: false },
    ],
    'action-m1': [
      { id: mkId(), text: 'Chodím na meetingy, jsem pozorovatel',              done: false },
      { id: mkId(), text: 'Ptám se na vše a chci pochopit „proč"',            done: false },
      { id: mkId(), text: 'Meeting s týmem – vzájemné představení + analýza', done: false },
      { id: mkId(), text: '1:1 s každým členem týmu',                          done: false },
    ],
    'action-m36': [
      { id: mkId(), text: 'Implementovat nový sales proces',                   done: false },
      { id: mkId(), text: 'Realizovat případné personální změny',             done: false },
      { id: mkId(), text: 'Zahájit klíčové obchodní projekty',                done: false },
      { id: mkId(), text: 'Stabilizovat výsledky a reportovat pokrok',        done: false },
    ],
    'needs-list': [
      { id: mkId(), text: 'Přístup k CRM a obchodním datům',                  done: false },
      { id: mkId(), text: 'Budget na sales aktivity',                          done: false },
      { id: mkId(), text: 'Pravidelné 1:1 s Martinem i Jakubem',             done: false },
    ],
    'ref-nochci': [
      { id: mkId(), text: 'Práce v silech bez společných cílů',               done: false },
      { id: mkId(), text: 'Tolerovat nedodávače bez jasné zpětné vazby',      done: false },
    ],
    'ref-jinak': [
      { id: mkId(), text: 'Držet slovo a být konzistentní',                   done: false },
      { id: mkId(), text: 'Hledat řešení společně, dávat důvěru',            done: false },
      { id: mkId(), text: 'Budovat silné vztahy s klíčovými stakeholdery',   done: false },
    ],
    'ref-hranice': [
      { id: mkId(), text: 'Dlouhodobé výmluvy bez akce',                      done: false },
      { id: mkId(), text: 'Nerespektování dohodnutých pravidel a KPIs',       done: false },
    ],
    'ref-uspech': [
      { id: mkId(), text: 'Splnění dohodnutých KPIs s oběma nadřízenými',    done: false },
      { id: mkId(), text: 'Fungující a motivovaný tým',                       done: false },
      { id: mkId(), text: 'Být viděn jako spolehlivý sales leader',          done: false },
    ],
  },
  flags: [
    { id: mkId(), text: 'Dva nadřízení – potenciálně rozdílná očekávání' },
    { id: mkId(), text: 'KPIs a targets zatím neznámé – nutno definovat rychle' },
    { id: mkId(), text: 'Nový v týmu – budování důvěry potrvá čas' },
  ],
  diary: '',
}

// ── Hook ────────────────────────────────────────────────────────────────
export default function useData() {
  const [user,       setUser]       = useState(undefined) // undefined = loading, null = signed out
  const [data,       setData]       = useState(null)
  const [dataLoading,setDataLoading]= useState(false)
  const [saveStatus, setSaveStatus] = useState('idle')    // idle | saving | saved

  const latestRef    = useRef(null)
  const saveTimerRef = useRef(null)
  const uidRef       = useRef(null)

  // ── Auth state ────────────────────────────────────────────────────────
  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u ?? null)
      if (u) {
        uidRef.current = u.uid
      } else {
        uidRef.current = null
        setData(null)
        setDataLoading(false)
      }
    })
  }, [])

  // ── Google sign-in ────────────────────────────────────────────────────
  const signIn = useCallback(async () => {
    try {
      await signInWithPopup(auth, provider)
    } catch (e) {
      console.error('Sign-in error', e)
    }
  }, [])

  // ── Sign-out ──────────────────────────────────────────────────────────
  const signOut = useCallback(async () => {
    await fbSignOut(auth)
  }, [])

  // ── Firestore listener (only when signed in) ─────────────────────────
  useEffect(() => {
    if (!user) return
    setDataLoading(true)
    const ref = doc(db, 'users', user.uid, 'data', 'main')
    const unsub = onSnapshot(ref, (snap) => {
      if (snap.exists()) {
        const d = snap.data()
        setData(d)
        latestRef.current = d
      } else {
        setDoc(ref, DEFAULT_DATA).catch(console.error)
        setData(DEFAULT_DATA)
        latestRef.current = DEFAULT_DATA
      }
      setDataLoading(false)
    }, (err) => {
      console.error('Firestore error', err)
      setDataLoading(false)
    })
    return unsub
  }, [user])

  // ── Update (debounced save) ────────────────────────────────────────────
  const update = useCallback((updater) => {
    setData(prev => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater }
      latestRef.current = next

      setSaveStatus('saving')
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
      saveTimerRef.current = setTimeout(async () => {
        const currentUid = uidRef.current
        if (currentUid && latestRef.current) {
          try {
            const ref = doc(db, 'users', currentUid, 'data', 'main')
            await setDoc(ref, latestRef.current)
            setSaveStatus('saved')
            setTimeout(() => setSaveStatus('idle'), 2000)
          } catch (e) {
            console.error('Save error', e)
            setSaveStatus('idle')
          }
        }
      }, 1500)

      return next
    })
  }, [])

  const loading = user === undefined || dataLoading

  return { user, data, loading, update, saveStatus, signIn, signOut }
}
