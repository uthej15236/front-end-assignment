import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { InputField, InputFieldProps } from '../components/InputField/InputField';

const meta: Meta<InputFieldProps> = {
  title: 'Components/InputField',
  component: InputField,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<InputFieldProps>;

export const Default: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    helperText: 'We will never share your email.',
    variant: 'outlined',
    size: 'md',
  },
};

export const Error: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    invalid: true,
    errorMessage: 'Invalid email address.',
    variant: 'filled',
    size: 'md',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Email',
    placeholder: 'Disabled input',
    disabled: true,
    variant: 'ghost',
    size: 'sm',
  },
};
