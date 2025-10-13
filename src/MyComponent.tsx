import { useGetLatest } from "react-table";

export function MyComponent() {
    // just use anything from `react-table`
    const x = useGetLatest(123);
    return <div>Hello, World {x()}!</div>;
}