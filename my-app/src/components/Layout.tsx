import { Link, Outlet } from "react-router-dom";

export default function Layout() {
	return (
		<div className="min-h-screen flex flex-col">
			<nav className="bg-gray-900 shadow-md">
				<ul className="flex gap-8 px-8 py-4 list-none m-0">
					<li>
						<Link
							to="/"
							className="text-white font-medium px-4 py-2 rounded hover:bg-gray-800 hover:text-blue-400 transition-colors"
						>
							Home
						</Link>
					</li>
					<li>
						<Link
							to="/about"
							className="text-white font-medium px-4 py-2 rounded hover:bg-gray-800 hover:text-blue-400 transition-colors"
						>
							About
						</Link>
					</li>
				</ul>
			</nav>
			<main className="flex-1 p-8 max-w-6xl mx-auto w-full">
				<Outlet />
			</main>
		</div>
	);
}
