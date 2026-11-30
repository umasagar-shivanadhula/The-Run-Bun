import { useState } from 'react'
import FormField from './FormField.jsx'

const emptyForm = { name: '', phone: '', course: '', requirements: '' }

function validate({ name, phone, course }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Enter Your Name.'
  if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = 'Correct 10-digit mobile number ivvandi.'
  if (!course) errors.course = ' Select Type of Class.'
  return errors
}

export default function Registration() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: undefined })
    setSuccess('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length === 0) {
      // Demo: backend ledu, kabatti data ekkadiki vellaledu
      setSuccess(`Thanks ${form.name.trim()}! Demo registration complete ayyindi.`)
      setForm(emptyForm)
    }
  }

  const common = (name) => ({ name, value: form[name], onChange: handleChange, error: errors[name] })

  return (
    <section className="registration reveal" id="classes">
      <form className="registration-form" onSubmit={handleSubmit} noValidate>
        <p>Class Cakes</p>
        <h2>Made from your <br />own hands</h2>
        <FormField {...common('name')} label="Name" />
        <FormField {...common('phone')} label="Phone" type="tel" maxLength={10} />
        <FormField {...common('course')} label="Class" as="select">
          <option value="">Class select cheyandi</option>
          <option>Cake Baking</option>
          <option>Cupcake Decoration</option>
          <option>Bread Making</option>
        </FormField>
        <FormField {...common('requirements')} label="Type your requirements" />
        <button type="submit">REGISTER</button>
        {success && <div className="alert alert-success mb-0" role="status">{success}</div>}
      </form>
      <div className="registration-video">
        <iframe title="Cake class video" src="https://www.youtube.com/embed/iIPbOkI0LI4" allowFullScreen />
      </div>
    </section>
  )
}
