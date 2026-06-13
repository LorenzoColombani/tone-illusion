import { createRoot } from 'react-dom/client'
import TextToneIllusion from './TextToneIllusion'
import './index.css'

// Render the artifact component verbatim. No StrictMode, so runtime behavior
// (effects, the visit counter) mirrors the original artifact sandbox exactly.
createRoot(document.getElementById('root')!).render(<TextToneIllusion />)
