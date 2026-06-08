import { useState, useEffect } from 'react'
import './Contact.css'

function Contact() {
  const [form, setForm] = useState({ nama: '', email: '', pesan: '' })
  const [guestbook, setGuestbook] = useState([])
  const [notif, setNotif] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('guestbook')
    if (saved) setGuestbook(JSON.parse(saved))

    const draft = localStorage.getItem('draft-contact')
    if (draft) setForm(JSON.parse(draft))
  }, [])

  useEffect(() => {
    if (form.nama || form.email || form.pesan) {
      localStorage.setItem('draft-contact', JSON.stringify(form))
    }
  }, [form])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newEntry = { ...form, id: Date.now() }
    const updated = [...guestbook, newEntry]
    setGuestbook(updated)
    localStorage.setItem('guestbook', JSON.stringify(updated))
    setForm({ nama: '', email: '', pesan: '' })
    localStorage.removeItem('draft-contact')
    setNotif('Pesan berhasil dikirim!')
    setTimeout(() => setNotif(''), 3000)
  }

  return (
    <main className="contact">
      <div className="contact-container">
        <div className="contact-header">
          <p className="contact-subtitle">GET IN TOUCH</p>
          <h1 className="contact-title">Contact</h1>
        </div>

        {notif && <div className="contact-notif">{notif}</div>}

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-field">
            <label htmlFor="nama">Nama</label>
            <input
              id="nama"
              name="nama"
              type="text"
              value={form.nama}
              onChange={handleChange}
              placeholder="Masukkan nama Anda"
              required
            />
          </div>
          <div className="contact-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Masukkan email Anda"
              required
            />
          </div>
          <div className="contact-field">
            <label htmlFor="pesan">Pesan</label>
            <textarea
              id="pesan"
              name="pesan"
              rows="5"
              value={form.pesan}
              onChange={handleChange}
              placeholder="Tulis pesan Anda"
              required
            />
          </div>
          <button type="submit" className="contact-submit">Kirim Pesan</button>
        </form>

        <div className="contact-guestbook">
          <h2 className="contact-guestbook-title">Guestbook</h2>
          {guestbook.length === 0 ? (
            <p className="contact-guestbook-empty">Belum ada pesan. Jadilah yang pertama!</p>
          ) : (
            <div className="contact-guestbook-list">
              {guestbook.slice().reverse().map((entry) => (
                <div key={entry.id} className="contact-guestbook-item">
                  <div className="contact-guestbook-header">
                    <strong>{entry.nama}</strong>
                    <span>{entry.email}</span>
                  </div>
                  <p>{entry.pesan}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

export default Contact
