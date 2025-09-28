import React from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { signupSchema } from "../../utils/validationSchema"; // your Yup schema file
import InputField from "../../component/InputField";
import { registerUser } from "../../api/services/";

const Signup = () => {
   const methods = useForm({
    resolver: yupResolver(signupSchema),
    mode: "onTouched",
  });

  const { handleSubmit, formState: { isSubmitting }, reset,control } = methods;
  const onSubmit = async (data) => {
    try {
      // call API
      await registerUser(data);

      // remove any query params that might exist (so sensitive values won't stay in URL)
      if (window.history && window.history.replaceState) {
        const path = window.location.pathname;
        window.history.replaceState(null, "", path);
      }

      alert("Signup successful");
      reset();
    } catch (err) {
      // show simple alert for now — adapt to toast/UI as needed
      const message = err?.message || err?.error || "Signup failed";
      alert(message);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="signup-container">
        <h2>Create Account</h2>
   <FormProvider {...methods}>
        {/* no action, rely on react submit handler; noValidate prevents browser native UI */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <InputField label="Name" name="name"  placeholder="Enter your full name" />

          <InputField label="Email" name="email" type="email"  placeholder="Enter your email" />

          <InputField label="Password" name="password" type="password"  placeholder="Enter password" />

          <InputField
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            placeholder="Confirm password"
          />

          <div className="form-group">
              <label htmlFor="role">Role</label>
              <Controller
                name="role"
                control={control}
                defaultValue=""
                render={({ field }) => (
                  <select {...field} id="role" className="form-control">
                    <option value="" disabled>
                      -- Select Role --
                    </option>
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                    {/* add more roles here if needed */}
                  </select>
                )}
              />
            </div>

          <InputField
            label="Phone Number"
            name="phone"
            type="tel"
            placeholder="Enter phone number"
            pattern="[0-9]{10}"
          />

          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? "Signing up..." : "Sign Up"}
          </button>
        </form>
        </FormProvider>
      </div>
    </div>
  );
};

export default Signup;
