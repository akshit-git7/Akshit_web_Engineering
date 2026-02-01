export default function Input({ icon, type = "text", placeholder, name, value, onChange, error, ...rest }) {
    return (
        <div>
            <div className="flex items-center gap-3 border rounded-lg px-3 py-2">
                <span className="text-gray-400">{icon}</span>
                <input
                    name={name}
                    value={value}
                    onChange={onChange}
                    type={type}
                    placeholder={placeholder}
                    className="w-full outline-none"
                    {...rest}
                />
            </div>
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    );
}

