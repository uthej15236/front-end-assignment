import React, { useState } from 'react';
import { InputField, InputFieldProps } from '../components/InputField/InputField';

export default function InputFieldExample() {
  const [value, setValue] = useState('');
  return (
    <div className="max-w-md mx-auto mt-10 space-y-6">
      <InputField
        label="Username"
        placeholder="Enter your username"
        helperText="This will be your public name."
        value={value}
        onChange={e => setValue(e.target.value)}
        variant="outlined"
        size="md"
      />
      <InputField
        label="Password"
        placeholder="Enter your password"
        invalid={value.length < 6}
        errorMessage={value.length < 6 ? 'Password must be at least 6 characters.' : ''}
        value={value}
        onChange={e => setValue(e.target.value)}
        variant="filled"
        size="lg"
      />
      <InputField
        label="Disabled"
        placeholder="Disabled input"
        disabled
        variant="ghost"
        size="sm"
      />
    </div>
  );
}
