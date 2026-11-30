import { useEffect, useState } from 'react';

// Current time, refreshed periodically so time-based statuses stay up to date (busy now, confirmation deadline...)
const useNow = (intervalMs: number = 30_000) => {
    const [now, setNow] = useState<number>(() => Date.now());

    useEffect(() => {
        const id = setInterval(() => setNow(Date.now()), intervalMs);
        return () => clearInterval(id);
    }, [intervalMs]);

    return now;
};

export default useNow;
