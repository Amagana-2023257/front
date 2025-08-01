// src/components/community/CreateCommunity.jsx

import React, { useState, useEffect, useCallback } from 'react';
import { Card, Form, Button, Spinner } from 'react-bootstrap';
import { useCreateCommunity } from '../../shared/hooks/useCreateCommunity';

export const CreateCommunity = () => {
  const { createCommunity, isLoading } = useCreateCommunity();
  const [form, setForm] = useState({
    name: '',
    description: '',
    department: '',
    file: null
  });
  const [preview, setPreview] = useState(null);

  const handleChange = useCallback(e => {
    const { name, value, files } = e.target;
    if (name === 'communityPicture') {
      const file = files[0] || null;
      setForm(f => ({ ...f, file }));
    } else {
      setForm(f => ({ ...f, [name]: value }));
    }
  }, []);

  useEffect(() => {
    if (form.file) {
      const url = URL.createObjectURL(form.file);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    }
    setPreview(null);
  }, [form.file]);

  const handleSubmit = async e => {
    e.preventDefault();
    // simple front-end validation
    if (!form.name.trim() || !form.description.trim() || !form.department.trim()) {
      return toast.error('Completa nombre, descripción y departamento');
    }
    const fd = new FormData();
    fd.append('name', form.name.trim());
    fd.append('description', form.description.trim());
    fd.append('department', form.department.trim());
    if (form.file) fd.append('communityPicture', form.file);

    const community = await createCommunity(fd);
    if (community) {
      // reset form
      setForm({ name: '', description: '', department: '', file: null });
    }
  };

  return (
    <Card className="mb-4 rounded-3 shadow-sm">
      <Card.Header className="fw-bold">
        Crea tu comunidad
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleSubmit} encType="multipart/form-data">
          <Form.Group className="mb-3" controlId="communityName">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              type="text"
              name="name"
              placeholder="Nombre de la comunidad"
              value={form.name}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="communityDescription">
            <Form.Label>Descripción</Form.Label>
            <Form.Control
              as="textarea"
              name="description"
              placeholder="Descripción breve"
              rows={2}
              value={form.description}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="communityDepartment">
            <Form.Label>Departamento</Form.Label>
            <Form.Control
              type="text"
              name="department"
              placeholder="Departamento"
              value={form.department}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3 text-center">
            <input
              type="file"
              id="communityPicture"
              name="communityPicture"
              accept="image/*"
              className="d-none"
              onChange={handleChange}
            />
            <Form.Label
              htmlFor="communityPicture"
              className="d-inline-block rounded-circle bg-secondary mb-2"
              style={{ width: 80, height: 80, overflow: 'hidden', cursor: 'pointer' }}
            >
              {preview
                ? <img src={preview} alt="preview" className="w-100 h-100 object-fit-cover" />
                : <span style={{ lineHeight: '80px', color: '#fff', fontSize: 24 }}>📷</span>
              }
            </Form.Label>
            <div className="text-muted small">
              Foto opcional
            </div>
          </Form.Group>

          <Button type="submit" className="w-100" disabled={isLoading}>
            {isLoading
              ? <><Spinner as="span" animation="border" size="sm" /> Creando...</>
              : 'Crear comunidad'
            }
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default CreateCommunity;
