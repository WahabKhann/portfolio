import React, { useState } from 'react';
import { inputs } from '../Form/index.constants';

const ContactForm: React.FC<{ onSubmit: (formData: { [key: string]: string }) => void }> = ({
  onSubmit,
}) => {
  const [formData, setFormData] = useState<{ [key: string]: string }>(
    inputs.reduce((acc, input) => ({ ...acc, [input.props.name]: '' }), {})
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData(inputs.reduce((acc, input) => ({ ...acc, [input.props.name]: '' }), {})); // Reset form
  };

  return (
    <form onSubmit={handleSubmit}>
      {inputs.map((input) => (
        <div key={input.props.id}>
          <label htmlFor={input.props.id}>{input.label}:</label>
          <input.component
            {...input.props}
            value={formData[input.props.name]}
            onChange={handleChange}
          />
        </div>
      ))}
      <button type="submit">Send</button>
    </form>
  );
};

export default ContactForm;