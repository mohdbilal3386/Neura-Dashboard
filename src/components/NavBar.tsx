import { NavLink } from 'react-router-dom'

const NavBar = () => {
    const getNavLinkClass = (isActive: boolean) => isActive ? 'text-white font-semibold underline' : 'text-blue-200 hover:text-white'

    return (
        <nav className="sticky top-0 bg-blue-600 text-white p-4 z-10 shadow-2xs">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <NavLink to="/" className="text-xl font-bold">Neura Dashboard</NavLink>
                <div className="space-x-4">
                    <NavLink to="/" className={({ isActive }) => getNavLinkClass(isActive)}>Products</NavLink>
                    <NavLink to="/favorites" className={({ isActive }) => getNavLinkClass(isActive)}>Favorites</NavLink>
                </div>
            </div>
        </nav>
    )
}

export default NavBar