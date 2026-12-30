import { useState } from "react";

export function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);
  const setFieldValue = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleChange = (e) => {
    const { name, value, doctype, checked } = e.target;
    setFieldValue(name, doctype === "checkbox" ? checked : value);
  };

  const reset = () => {
    alert(JSON.stringify(values));
    setValues(initialValues);
  };

  return { values, handleChange, setFieldValue, reset };
}
