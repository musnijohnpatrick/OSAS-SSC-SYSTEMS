export default function Login() {
return (
<form className="bg-white rounded-xl shadow p-6 max-w-sm mx-auto space-y-4">
<h2 className="font-bold text-lg text-center">Login Portal</h2>
<input className="w-full border p-2 rounded" placeholder="Email or Student ID" />
<input type="password" className="w-full border p-2 rounded" placeholder="Password" />
<button className="w-full bg-blue-700 text-white py-2 rounded">Login</button>
</form>
);
}