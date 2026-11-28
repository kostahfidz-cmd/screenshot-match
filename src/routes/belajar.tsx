import { createFileRoute, Outlet } from '@tanstack/react-router';
export const Route=createFileRoute('/belajar')({component:LearningLayout});
function LearningLayout(){return <Outlet/>;}
