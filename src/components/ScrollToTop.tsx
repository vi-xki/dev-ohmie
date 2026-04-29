import { useEffect } from 'react';
import { useRouter } from 'next/router';

const ScrollToTop = () => {
    const router = useRouter();
    const pathname = router.asPath;

    useEffect(() => {
        // Only scroll to top if there is no hash
        if (!window.location.hash) {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }, [pathname]);

    return null;
};

export default ScrollToTop;
