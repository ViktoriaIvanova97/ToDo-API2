import { Form, Input, message, Button, Select } from 'antd'
import { useDispatch } from 'react-redux'
import { useState } from 'react'
import { register, login } from '../api/apiAuth'
import { useNavigate } from 'react-router-dom'

function Auth() {
  const [form] = Form.useForm()
  const [isRegister, setIsRegister] = useState(true)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const onRegister = async (value) => {
    const result = await dispatch(register(value))

    if (register.fulfilled.match(result)) {
      message.success('Регистрация успешна')
      navigate('/todo')
    }

    if (register.rejected.match(result)) {
      message.success(result.payload)
    }
  }

   const onLogin = async (value) => {
    const result = await dispatch(register(value))

    if (register.fulfilled.match(result)) {
      message.success('Вход успешный')
      navigate('/todo')
    }

    if (register.rejected.match(result)) {
      message.success(result.payload)
    }
  }

  return (
    <div>
      <Button onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? 'Уже есть профиль' : 'Зарегистрироваться'}
      </Button>
      {isRegister ? (
        <Form form={form} layout="vertical" onFinish={onRegister}>
          <Form.Item
            label="Логин"
            name="username"
            rules={[{ required: true, message: 'Введите логин' }]}
          >
            <Input placeholder="Введите логин" />
          </Form.Item>
          <Form.Item
            label="email"
            name="email"
            rules={[{ required: true, message: 'Введите email' }]}
          >
            <Input placeholder="Введите email" />
          </Form.Item>
          <Form.Item
            label="email"
            name="email"
            rules={[
              { required: true, message: 'Введите email' },
              { type: 'email', message: 'Некорректный email' },
            ]}
          >
            <Input placeholder="Введите email" />
          </Form.Item>
          <Form.Item
            label="пароль"
            name="password"
            rules={[
              { required: true, message: 'Введите пароль' },
              { min: 6, message: 'Минимум 6 символов' },
            ]}
          >
            <Input placeholder="Введите пароль" />
          </Form.Item>
          <Form.Item
            label="пол"
            name="gender"
            rules={[{ required: true, message: 'выберете пол' }]}
          >
            <Select>
              <Select.Option value="male">Мужской</Select.Option>
              <Select.Option value="female">Женский</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            label="Возраст"
            name="age"
            rules={[{ required: true, message: 'Введите возраст' }]}
          >
            <Input placeholder="Введите возраст" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            Зарегистрироваться
          </Button>
        </Form>
      ) : (
        <Form form={form} layout="vertical" onFinish={onLogin}>
          <Form.Item
            label="email"
            name="email"
            rules={[
              { required: true, message: 'Введите email' },
              { type: 'email', message: 'Некорректный email' },
            ]}
          >
            <Input placeholder="Введите email" />
          </Form.Item>
          <Form.Item
            label="пароль"
            name="password"
            rules={[
              { required: true, message: 'Введите пароль' },
              { min: 6, message: 'Минимум 6 символов' },
            ]}
          >
            <Input placeholder="Введите пароль" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            Войти
          </Button>
        </Form>
      )}
    </div>
  )
}

export default Auth
