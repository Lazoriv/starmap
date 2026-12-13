import { useState } from "react";
import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";
import './Login.scss';

const Login = ({ onLogin }) => {

  const [name, setName] = useState('');

  const handleLogin = () => {
    if (!name.trim()) return;

    localStorage.setItem("username", name);
    onLogin(name);
  };

  return (
    <section className="login">
        <div className="login__container">
            <div className="login__content">
                <h2>Enter your name</h2>
                <Input
                    className="input"
                    value={name}
                    setValue={setName}
                    placeholder="Your name"
                />
                <Button className="btn" onClick={handleLogin}>
                    Start
                </Button>
            </div>
        </div>
    </section>
  );
};

export default Login;