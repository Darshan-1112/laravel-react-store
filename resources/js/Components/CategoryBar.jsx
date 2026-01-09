import { Link, usePage } from '@inertiajs/react';

export default function CategoryBar() {
    const { selectedCategory } = usePage().props;

    const categories = [
        { name: 'Men', slug: 'men' },
        { name: 'Women', slug: 'women' },
        { name: 'Child', slug: 'child' },
        { name: 'Others', slug: 'others' },
    ];

    return (
        <div className="flex gap-4 justify-center mb-10">
            {categories.map(cat => (
                <Link
                    key={cat.slug}
                    href={`/?category=${cat.slug}`}
                    className={`px-5 py-2 border rounded transition ${
                        selectedCategory === cat.slug
                            ? 'bg-black text-white'
                            : 'hover:bg-black hover:text-white'
                    }`}
                >
                    {cat.name}
                </Link>
            ))}
        </div>
    );
}
