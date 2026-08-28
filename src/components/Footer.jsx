import { profile } from '../data/siteData.js'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <p>
        &copy; {year} {profile.name}. Built with React &amp; Vite.
      </p>
    </footer>
  )
}
