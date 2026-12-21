import { useEffect, useRef, useState } from 'react'
import {
  profil,
  chiffres,
  aPropos,
  qualites,
  interets,
  langues,
  experiences,
  rapportStage,
  publics,
  chaine,
  categories,
  projets,
  competences,
  formations,
  engagements,
  badge,
} from './data.js'

const sections = [
  { id: 'recherche', label: 'Ma recherche' },
  { id: 'apropos', label: 'À propos' },
  { id: 'experience', label: 'Expérience' },
  { id: 'projets', label: 'Projets' },
  { id: 'competences', label: 'Compétences' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'engagements', label: 'Engagements' },
  { id: 'contact', label: 'Contact' },
]

// Thème clair ou sombre : préférence du système au départ, puis le choix du visiteur
function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'clair')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  const basculer = () => {
    const suivant = theme === 'sombre' ? 'clair' : 'sombre'
    localStorage.setItem('theme', suivant)
    setTheme(suivant)
  }
  return [theme, basculer]
}

function IconeTheme({ theme }) {
  return theme === 'sombre' ? (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}

// Fait apparaître les blocs quand ils arrivent à l'écran
function useApparition() {
  useEffect(() => {
    const blocs = document.querySelectorAll('.apparait:not(.visible)')
    const obs = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    blocs.forEach((b) => obs.observe(b))
    return () => obs.disconnect()
  })
}

// Section affichée en ce moment, pour surligner le menu
function useSectionActive() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])
  return active
}

function Compteur({ valeur }) {
  const [n, setN] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      obs.disconnect()
      let debut = null
      const duree = 1400
      const pas = (t) => {
        if (debut === null) debut = t
        const p = Math.min((t - debut) / duree, 1)
        setN(Math.round(valeur * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(pas)
      }
      requestAnimationFrame(pas)
    })
    obs.observe(el)
    return () => obs.disconnect()
  }, [valeur])
  return <span ref={ref}>{n.toLocaleString('fr-FR')}</span>
}

function Menu({ active, theme, basculerTheme }) {
  const [ouvert, setOuvert] = useState(false)
  const [defile, setDefile] = useState(false)
  useEffect(() => {
    const f = () => setDefile(window.scrollY > 40)
    window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <nav className={`menu ${defile || ouvert ? 'defile' : ''}`}>
      <a href="#haut" className="menu-nom">
        Mell <strong>OBISSA</strong>
      </a>
      <div className="menu-droite">
      <button
        className="theme-bouton"
        onClick={basculerTheme}
        aria-label={theme === 'sombre' ? 'Passer en mode clair' : 'Passer en mode sombre'}
        title={theme === 'sombre' ? 'Mode clair' : 'Mode sombre'}
      >
        <IconeTheme theme={theme} />
      </button>
      <button className="menu-bouton" onClick={() => setOuvert(!ouvert)} aria-label="Ouvrir le menu">
        <span />
        <span />
        <span />
      </button>
      </div>
      <div className={`menu-liens ${ouvert ? 'ouvert' : ''}`}>
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'actif' : ''} onClick={() => setOuvert(false)}>
            {s.label}
          </a>
        ))}
      </div>
    </nav>
  )
}

function Accueil() {
  return (
    <header className="accueil" id="haut">
      <div className="bulle b1" />
      <div className="bulle b2" />
      <div className="bulle b3" />
      <div className="accueil-contenu">
        <div className="accueil-texte">
          <p className="accueil-dispo">
            <span className="point" /> Disponible en septembre 2027 | cycle ingénieur en apprentissage
          </p>
          <h1>
            {profil.prenom} <span>{profil.nom}</span>
          </h1>
          <p className="accueil-titre">{profil.titre}</p>
          <p className="accueil-sous">{profil.sousTitre}</p>
          <p className="accueil-accroche">{profil.accroche}</p>
          <ul className="accueil-etiquettes">
            {profil.etiquettes.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
          <div className="boutons">
            <a className="bouton plein" href="#entreprises">
              Vous êtes une entreprise
            </a>
            <a className="bouton" href="#ecoles">
              Vous êtes une école
            </a>
          </div>
          <p className="accueil-reseaux">
            <a href={profil.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <span>|</span>
            <a href={profil.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <span>|</span>
            <a href={`tel:${profil.telephoneLien}`}>{profil.telephone}</a>
            <span>|</span>
            <a href={profil.cv} target="_blank" rel="noreferrer">
              Mon CV (PDF)
            </a>
          </p>
        </div>
        <div className="accueil-photo">
          <div className="cadre-photo">
            <img src={profil.photo} alt={`${profil.prenom} ${profil.nom}`} />
          </div>
          <div className="carte-flottante cf1">
            <strong>Superset</strong>
            <span>en production</span>
          </div>
          <div className="carte-flottante cf2">
            <strong>Python et SQL</strong>
            <span>au quotidien</span>
          </div>
        </div>
      </div>
      <div className="chiffres">
        {chiffres.map((c) => (
          <div key={c.texte} className="chiffre">
            <strong>
              <Compteur valeur={c.valeur} />
              {c.suffixe}
            </strong>
            <span>{c.texte}</span>
          </div>
        ))}
        <div className="chiffre">
          <strong>
            <Compteur valeur={projets.length} />
          </strong>
          <span>projets détaillés sur ce site</span>
        </div>
      </div>
    </header>
  )
}

function Titre({ sur, children }) {
  return (
    <div className="titre-section apparait">
      <p>{sur}</p>
      <h2>{children}</h2>
    </div>
  )
}

function Recherche() {
  return (
    <section id="recherche" className="section">
      <Titre sur="Entreprises et écoles">Ce que je recherche</Titre>
      <p className="intro apparait">
        Ma rentrée 2027 se joue à deux : une école qui m'accepte en cycle ingénieur par apprentissage, et une entreprise
        qui m'accueille pendant ces trois ans. Voici ce que je peux apporter à chacune.
      </p>
      <div className="publics">
        {publics.map((p) => (
          <article key={p.id} id={p.id} className="public apparait">
            <p className="public-pour">{p.pour}</p>
            <h3>{p.titre}</h3>
            <p>{p.texte}</p>
            <dl>
              {p.points.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
            <div className="public-actions">
              <a className="bouton plein" href={`mailto:${profil.courriel}?subject=${encodeURIComponent(p.sujet)}`}>
                {p.action}
              </a>
              <a className="bouton contour" href={profil.cv} target="_blank" rel="noreferrer">
                Mon CV (PDF)
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Rapport({ onImage }) {
  const r = rapportStage
  return (
    <article className="rapport apparait">
      <button className="rapport-couv" onClick={() => onImage(r.couverture)} aria-label="Agrandir la couverture">
        <img src={r.couverture} alt="Couverture de mon rapport de stage" loading="lazy" />
      </button>
      <div className="rapport-corps">
        <p className="rapport-sur">Mon rapport de stage</p>
        <h3>{r.titre}</h3>
        <p className="rapport-infos">{r.infos.join(' | ')}</p>
        <h4>La question de départ</h4>
        <p className="rapport-question">{r.question}</p>
        <div className="rapport-colonnes">
          <div>
            <h4>Le plan</h4>
            <ol>
              {r.plan.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
          </div>
          <div>
            <h4>Ce que j'en retiens</h4>
            <ul>
              {r.retenu.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="rapport-action">
          <a
            className="bouton plein"
            href={`mailto:${profil.courriel}?subject=${encodeURIComponent('Demande du rapport de stage')}`}
          >
            Demander le rapport complet
          </a>
          <span>Le document cite des données internes de FormaSup Auvergne : je l'envoie sur demande.</span>
        </div>
      </div>
    </article>
  )
}

function APropos() {
  return (
    <section id="apropos" className="section">
      <Titre sur="Qui je suis">À propos de moi</Titre>
      <div className="apropos">
        <div className="apropos-texte apparait">
          {aPropos.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <aside className="apropos-cote apparait">
          {qualites.map((q) => (
            <div key={q.titre} className="qualite">
              <h3>{q.titre}</h3>
              <p>{q.texte}</p>
            </div>
          ))}
          <div className="qualite petit">
            <h3>Langues</h3>
            {langues.map((l) => (
              <p key={l.langue}>
                <strong>{l.langue}</strong> : {l.niveau}
              </p>
            ))}
            <h3>Centres d'intérêt</h3>
            <ul className="puces">
              {interets.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <p className="permis">Permis B</p>
          </div>
        </aside>
      </div>
    </section>
  )
}

function Experience({ onImage }) {
  return (
    <section id="experience" className="section">
      <Titre sur="Ce que je fais">Expérience professionnelle</Titre>
      <div className="chaine apparait">
        <p className="chaine-titre">La plateforme que j'administre chez FormaSup Auvergne</p>
        <div className="chaine-etapes">
          {chaine.map((c, i) => (
            <div key={c.titre} className="etape">
              <span className="etape-num">{i + 1}</span>
              <strong>{c.titre}</strong>
              <span>{c.detail}</span>
            </div>
          ))}
        </div>
        <p className="chaine-note">
          Le tout tourne dans Docker, se déploie avec GitLab CI/CD, et chaque partenaire ne voit que ses propres données.
        </p>
      </div>
      <div className="frise-exp">
        {experiences.map((x) => (
          <article key={x.poste} className="exp apparait">
            <div className="exp-tete">
              <div>
                <h3>{x.poste}</h3>
                <p className="exp-structure">{x.structure}</p>
              </div>
              <div className="exp-droite">
                <span className="exp-periode">{x.periode}</span>
                <span className="exp-type">{x.type}</span>
              </div>
            </div>
            <ul>
              {x.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <ul className="etiquettes">
              {x.outils.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <Rapport onImage={onImage} />
    </section>
  )
}

function Projets({ onOuvrir }) {
  const [cat, setCat] = useState('Tous')
  const liste = cat === 'Tous' ? projets : projets.filter((p) => p.categorie === cat)
  return (
    <section id="projets" className="section">
      <Titre sur="Ce que j'ai construit">Projets</Titre>
      <div className="filtres apparait">
        {categories.map((c) => (
          <button key={c} className={cat === c ? 'actif' : ''} onClick={() => setCat(c)}>
            {c}
            <span>{c === 'Tous' ? projets.length : projets.filter((p) => p.categorie === c).length}</span>
          </button>
        ))}
      </div>
      <div className="grille" key={cat}>
        {liste.map((p, i) => (
          <article key={p.id} className="carte" style={{ animationDelay: `${i * 0.05}s` }} onClick={() => onOuvrir(p)}>
            <div className="carte-visuel">
              {p.image ? <img src={p.image} alt="" loading="lazy" /> : <div className="vignette">{p.vignette}</div>}
              <span className="carte-cat">{p.categorie}</span>
            </div>
            <div className="carte-corps">
              <p className="carte-cadre">{p.cadre}</p>
              <h3>{p.titre}</h3>
              <p>{p.resume}</p>
              <ul className="etiquettes">
                {p.outils.slice(0, 4).map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
              <span className="carte-plus">Voir le détail</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function FicheProjet({ projet, onFermer }) {
  const [img, setImg] = useState(0)
  useEffect(() => {
    const f = (e) => e.key === 'Escape' && onFermer()
    document.addEventListener('keydown', f)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', f)
      document.body.style.overflow = ''
    }
  }, [onFermer])
  const images = projet.images || (projet.image ? [projet.image] : [])
  return (
    <div className="voile" onClick={onFermer}>
      <div className={`fiche ${images.length ? '' : 'sans-image'}`} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="fermer" onClick={onFermer} aria-label="Fermer">
          ×
        </button>
        {images.length > 0 && (
          <div className="fiche-image">
            <img src={images[img]} alt={projet.titre} />
            {images.length > 1 && (
              <div className="fiche-miniatures">
                {images.map((m, i) => (
                  <button key={m} className={i === img ? 'actif' : ''} onClick={() => setImg(i)}>
                    <img src={m} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
        <div className="fiche-corps">
          <p className="carte-cadre">
            {projet.categorie} | {projet.cadre}
          </p>
          <h3>{projet.titre}</h3>
          <h4>Le contexte</h4>
          <p>{projet.contexte}</p>
          <h4>Ce que j'ai fait</h4>
          <ul>
            {projet.fait.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <h4>Résultats</h4>
          <ul className="resultats">
            {projet.resultats.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <ul className="etiquettes">
            {projet.outils.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <a className="bouton plein" href={projet.lien} target="_blank" rel="noreferrer">
            Voir le code sur GitHub
          </a>
        </div>
      </div>
    </div>
  )
}

function Competences() {
  return (
    <section id="competences" className="section">
      <Titre sur="Mes outils">Compétences</Titre>
      <div className="competences">
        {competences.map((c) => (
          <div key={c.domaine} className="bloc-comp apparait">
            <h3>{c.domaine}</h3>
            <ul className="etiquettes grandes">
              {c.liste.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Parcours() {
  return (
    <section id="parcours" className="section">
      <Titre sur="Mes études">Parcours</Titre>
      <ol className="frise">
        <li className="apparait futur">
          <span className="frise-periode">Septembre 2027</span>
          <div className="frise-carte">
            <h3>Cycle ingénieur en apprentissage</h3>
            <p className="frise-lieu">Mon prochain objectif</p>
            <p>Trois ans pour élargir mes compétences vers le développement logiciel, les systèmes d'information et la cybersécurité.</p>
          </div>
        </li>
        {formations.map((f) => (
          <li key={f.titre} className="apparait">
            <span className="frise-periode">{f.periode}</span>
            <div className="frise-carte">
              <h3>{f.titre}</h3>
              <p className="frise-lieu">{f.lieu}</p>
              {f.detail && <p>{f.detail}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Engagements() {
  return (
    <section id="engagements" className="section">
      <Titre sur="En dehors des cours">Engagements</Titre>
      <div className="engagements">
        {engagements.map((e) => (
          <div key={e.titre} className="engagement apparait">
            <span className="eng-periode">{e.periode}</span>
            <h3>{e.titre}</h3>
            <p className="eng-lieu">{e.lieu}</p>
            <p>{e.texte}</p>
          </div>
        ))}
      </div>
      <a className="badge apparait" href={badge.lien} target="_blank" rel="noreferrer">
        <img src={badge.image} alt="" />
        <span>
          <strong>{badge.titre}</strong>
          {badge.emetteur}
        </span>
      </a>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="contact-boite apparait">
        <div>
          <p className="contact-sur">Me contacter</p>
          <h2>Entreprise ou école, parlons de septembre 2027</h2>
          <p className="contact-texte">{profil.recherche}</p>
        </div>
        <div className="contact-liens">
          <a href={`tel:${profil.telephoneLien}`}>
            <span>Téléphone</span>
            {profil.telephone}
          </a>
          <a href={`mailto:${profil.courriel}`}>
            <span>Courriel</span>
            {profil.courriel}
          </a>
          <a href={profil.linkedin} target="_blank" rel="noreferrer">
            <span>LinkedIn</span>
            Mell Florda OBISSA
          </a>
          <a href={profil.github} target="_blank" rel="noreferrer">
            <span>GitHub</span>
            github.com/Mell-OBISSA
          </a>
          <a href={profil.cv} target="_blank" rel="noreferrer">
            <span>CV</span>
            Télécharger mon CV (PDF)
          </a>
          <p>
            <span>Localisation</span>
            {profil.lieu}
          </p>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [projet, setProjet] = useState(null)
  const [image, setImage] = useState(null)
  const active = useSectionActive()
  const [theme, basculerTheme] = useTheme()
  useApparition()
  return (
    <>
      <Menu active={active} theme={theme} basculerTheme={basculerTheme} />
      <Accueil />
      <main>
        <Recherche />
        <APropos />
        <Experience onImage={setImage} />
        <Projets onOuvrir={setProjet} />
        <Competences />
        <Parcours />
        <Engagements />
        <Contact />
      </main>
      <footer className="pied">
        <p>
          {profil.prenom} {profil.nom} | {profil.lieu}
        </p>
        <a href="#haut">Revenir en haut</a>
      </footer>
      {projet && <FicheProjet projet={projet} onFermer={() => setProjet(null)} />}
      {image && (
        <div className="voile" onClick={() => setImage(null)}>
          <img className="image-grande" src={image} alt="" />
        </div>
      )}
    </>
  )
}
