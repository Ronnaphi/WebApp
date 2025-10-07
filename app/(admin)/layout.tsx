import { ReactNode } from 'react';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import Link from 'next/link';
import SignOutButton from '@/components/layout/sign-out-button';

const AdminSidebar = () => {
    return (
        <aside className="w-64 bg-gray-800 text-white p-4 flex flex-col">
            <h2 className="font-bold text-2xl mb-8">Admin Panel</h2>
            <nav className="flex flex-col space-y-2 flex-grow">
                <Link href="/admin/dashboard" className="hover:bg-gray-700 p-2 rounded">Dashboard</Link>
                <Link href="/admin/users" className="hover:bg-gray-700 p-2 rounded">Users</Link>
                <Link href="/admin/posts" className="hover:bg-gray-700 p-2 rounded">Posts</Link>
                <Link href="/admin/services" className="hover:bg-gray-700 p-2 rounded">Services</Link>
                <Link href="/admin/applications" className="hover:bg-gray-700 p-2 rounded">Job Applications</Link>
            </nav>
            <div className="mt-auto">
                <SignOutButton />
            </div>
        </aside>
    );
};


export default async function AdminLayout({
    children,
}: {
    children: ReactNode;
}) {
    const session = await getServerSession(authOptions);

    // This check protects all routes in the (admin) group
    if (!session) {
        redirect('/admin/login');
    }

    // Allow access for ADMIN and EDITOR roles, with specific page access handled within the pages themselves.
    if (session.user.role !== 'ADMIN' && session.user.role !== 'EDITOR') {
        redirect('/admin/login?error=Forbidden');
    }

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
            <AdminSidebar />
            <main className="flex-grow p-8 overflow-auto">
                {children}
            </main>
        </div>
    );
}