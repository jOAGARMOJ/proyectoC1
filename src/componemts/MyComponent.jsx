function MyComponent({ title, description, active = false }) {
    return (
        <div className={`card ${active ? 'active' : ''}`}>
            <h1>{title}</h1>
            <p>{description}</p>
            {active && (
                <span className="badge">Destacado</span>
            )}
        </div>
    );
}
export default MyComponent;