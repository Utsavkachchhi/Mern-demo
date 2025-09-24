import InputField from "../../component/InputFIeld";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { loginSchema } from "../../utils/validationSchema";

const Login = () => {

    const {control,handleSubmit} = useForm({
        resolver : yupResolver(loginSchema),
    });

    return (
       <div class="login-container">
    <h2>Login</h2>
    <form>
      <label for="email">Email</label>
      <input type="email" id="email" name="email" placeholder="Enter your email" required />

      <label for="password">Password</label>
      <input type="password" id="password" name="password" placeholder="Enter your password" required />

      <button type="submit" class="submit-btn">Log In</button>
    </form>
  </div>
    )

}

export default Login;