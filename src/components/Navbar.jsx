import image from "../Image/solo_logo.png"

const Navbar = () => {
    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className="bg-blitz-blue flex items-center justify-between px-8 h-14 sticky top-0 z-50">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8  rounded-lg flex items-center justify-center">
                    <img src={image} alt="Approval Notifications" style={{ width: 35, height: 40 ,}} />
                </div>
                <span className="text-white font-heading font-semibold text-base tracking-wide">
                    BLITZ PORTAL
                </span>
            </div>

            <div className="hidden md:flex items-center gap-10">
                {['features', 'how', 'demo'].map((id, i) => (
                    <button
                        key={id}
                        onClick={() => scrollTo(id)}
                        className="text-white/80 hover:text-white text-sm transition"
                    >
                        {['Features', 'How it works', 'About'][i]}
                    </button>
                ))}
            </div>

            <button
                onClick={() => scrollTo('demo')}
                className="bg-blitz-light hover:bg-[#1A90C5] text-white text-sm font-semibold px-5 py-2 rounded-lg transition"
            >
                Book a Demo
            </button>
        </nav>
    );
};

export default Navbar;