import React from "react";
import { useFormContext, Controller } from "react-hook-form";

const InputField = ({ label, name, type = "text", ...rest }) => {
  
  const {
    control,
    formState: { errors },
  } = useFormContext();

  const errorMessage = errors?.[name]?.message;

  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <input
            id={name}
            type={type}
            {...field}
            {...rest}
            className={`form-input ${errorMessage ? "input-error" : ""}`}
            aria-invalid={!!errorMessage}
            aria-describedby={errorMessage ? `${name}-error` : undefined}
          />
        )}
      />
      {errorMessage && (
        <p id={`${name}-error`} className="error-text" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default InputField;
