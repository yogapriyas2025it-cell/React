
import { useForm } from 'react-hook-form';

export default function Signup() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  // Registration Function
  async function registration(data) {

    try {

      const response = await fetch('http://localhost:3000/api/register', {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.msg || 'Registration failed');
      }

      alert(result.msg || 'Registration Successful!');

    } catch (error) {

      console.log(error);
      alert(error.message || 'Server connection failed');

    }
  }

  return (

    <form onSubmit={handleSubmit(registration)}>

      <h2>Signup Form</h2>

      {/* Username */}
      <input
        type="text"
        placeholder="Username"
        {...register("username", {
          required: true,
          maxLength: 80
        })}
      />

      {errors.username && (
        <p>Username is required</p>
      )}

      {/* Email */}
      <input
        type="email"
        placeholder="Email"
        {...register("email", {
          required: true,
          pattern: /^\S+@\S+$/i
        })}
      />

      {errors.email && (
        <p>Enter a valid email</p>
      )}

      {/* Password */}
      <input
        type="password"
        placeholder="Password"
        {...register("password", {
          required: true,
          minLength: 8
        })}
      />

      {errors.password && (
        <p>Password must be at least 8 characters</p>
      )}

      {/* Role */}
      <select {...register("role")}>
        <option value="seller">Seller</option>
        <option value="buyer">Buyer</option>
        <option value="admin">Admin</option>
      </select>

      {/* Submit */}
      <input type="submit" value="Register" />

    </form>
  );
}
