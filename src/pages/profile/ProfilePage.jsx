// src/pages/profile/ProfilePage.jsx
import React, { useEffect, useState, useCallback } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Spinner,
  Image,
  Badge,
  Alert
} from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import NavBar from '../../components/nav/NavBar';
import MobileNav from '../../components/nav/MobileNav';
import { useUserDetails } from '../../shared/hooks/useUserDetails';
import { useGetUserById } from '../../shared/hooks/useGetUserById';
import { useUpdateUser } from '../../shared/hooks/useUpdateUser';

const ProfilePage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user: me, logout } = useUserDetails();
  const userId = me?.id;

  const { user, isLoading: loading, error } = useGetUserById(userId);
  const { updateUser, isLoading: saving } = useUpdateUser();

  const [form, setForm] = useState({
    username: '',
    name: '',
    surname: '',
    bio: '',
    dateOfBirth: '',
    email: '',
    role: '',
    followersCount: 0,
    followingCount: 0
  });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');

  // Cargar datos de usuario al montar
  useEffect(() => {
    if (user) {
      setForm({
        username: user.username || '',
        name: user.name || '',
        surname: user.surname || '',
        bio: user.bio || '',
        dateOfBirth: user.dateOfBirth?.slice(0, 10) || '',
        email: user.email || '',
        role: user.role || '',
        followersCount: user.followersCount ?? (user.followers?.length || 0),
        followingCount: user.followingCount ?? (user.following?.length || 0)
      });
      setAvatarPreview(user.profilePicture || '');
    }
  }, [user]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFile = e => {
    const file = e.target.files[0];
    if (!file) return;

    const allowedExt = ['jpg', 'jpeg'];
    const ext = file.name.split('.').pop().toLowerCase();
    if (!allowedExt.includes(ext)) {
      toast.error('Solo se permiten imágenes JPG o JPEG');
      return;
    }

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleSubmit = useCallback(async e => {
    e.preventDefault();

    if (!form.username.trim()) {
      toast.error('El usuario es obligatorio');
      return;
    }

    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (key !== 'role' && key !== 'followersCount' && key !== 'followingCount') {
        payload.append(key, value);
      }
    });
    if (avatarFile) payload.append('profilePicture', avatarFile);

    try {
      const updated = await updateUser(userId, payload);
      if (updated) {
        const session = JSON.parse(sessionStorage.getItem('userDetails') || '{}');
        session.user = { ...session.user, ...updated };
        sessionStorage.setItem('userDetails', JSON.stringify(session));
        toast.success('Perfil actualizado');
        navigate('/');
      }
    } catch (err) {
      console.error('Profile update error:', err);
      toast.error('No se pudo actualizar el perfil');
    }
  }, [form, avatarFile, updateUser, userId, navigate]);

  if (!isAuthenticated) {
    return (
      <Container fluid className="mt-5 text-center">
        <h4>Debes iniciar sesión para editar tu perfil.</h4>
      </Container>
    );
  }

  if (error) {
    return (
      <Container fluid className="mt-5 text-center">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <>
      <div className="d-none d-lg-block"><NavBar /></div>
      <div className="d-lg-none"><MobileNav /></div>

      <Container fluid className="mt-4">
        <Row className="justify-content-center">
          <Col xs={12} md={8} lg={6}>
            {loading ? (
              <div className="text-center my-5">
                <Spinner animation="border" />
              </div>
            ) : (
              <Card className="card-flat animate-fade-in-down">
                <Card.Header className="bg-digecur-gradient text-white">
                  <h4 className="mb-0">Editar Perfil</h4>
                </Card.Header>
                <Card.Body>
                  <Form onSubmit={handleSubmit} encType="multipart/form-data">
                    <div className="text-center mb-4">
                      <Image
                        src={avatarPreview}
                        roundedCircle
                        width={100}
                        height={100}
                        className="mb-2 avatar-hover animate-fade-in-up"
                      />
                      <Form.Control
                        type="file"
                        accept=".jpg,.jpeg"
                        onChange={handleFile}
                        className="form-control-sm mx-auto mt-2 flat-input"
                        style={{ maxWidth: 200 }}
                      />
                      <div className="mt-3">
                        <Badge bg="secondary" className="me-2">Rol: {form.role}</Badge>
                        <Badge bg="info" className="me-2">Seguidores: {form.followersCount}</Badge>
                        <Badge bg="info">Siguiendo: {form.followingCount}</Badge>
                      </div>
                    </div>

                    <Form.Group className="mb-3">
                      <Form.Label>Usuario</Form.Label>
                      <Form.Control
                        name="username"
                        value={form.username}
                        onChange={handleChange}
                        className="flat-input"
                      />
                    </Form.Group>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Nombre</Form.Label>
                          <Form.Control
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            className="flat-input"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Apellido</Form.Label>
                          <Form.Control
                            name="surname"
                            value={form.surname}
                            onChange={handleChange}
                            className="flat-input"
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-3">
                      <Form.Label>Biografía</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        name="bio"
                        value={form.bio}
                        onChange={handleChange}
                        className="flat-input"
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Fecha de Nacimiento</Form.Label>
                      <Form.Control
                        type="date"
                        name="dateOfBirth"
                        value={form.dateOfBirth}
                        onChange={handleChange}
                        className="flat-input"
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label>Correo (no editable)</Form.Label>
                      <Form.Control
                        name="email"
                        value={form.email}
                        disabled
                        className="flat-input"
                      />
                    </Form.Group>

                    <div className="d-flex justify-content-between">
                      <Button
                        variant="outline-secondary"
                        onClick={logout}
                        className="flat-btn"
                      >
                        Cerrar Sesión
                      </Button>
                      <Button
                        type="submit"
                        variant="primary"
                        disabled={saving}
                        className="flat-btn animate-slide-in-up"
                      >
                        {saving ? 'Guardando...' : 'Guardar cambios'}
                      </Button>
                    </div>
                  </Form>
                </Card.Body>
              </Card>
            )}
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default React.memo(ProfilePage);
