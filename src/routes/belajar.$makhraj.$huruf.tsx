import { createFileRoute, notFound } from '@tanstack/react-router';
import { letters } from '@/lib/curriculum';
import { LetterPage } from '@/components/letter-page';
import { pageHead } from '@/lib/metadata';
export const Route=createFileRoute('/belajar/$makhraj/$huruf')({
  loader:({params})=>{const letter=letters.find(l=>l.id===params.huruf&&l.makhraj===params.makhraj);if(!letter)throw notFound();return {letter};},
  head:({loaderData})=>pageHead(loaderData?`Huruf ${loaderData.letter.name}`:'Huruf tidak ditemukan',loaderData?`Kenali makhraj ${loaderData.letter.name}, sifat huruf, dan latihan membaca bertahap di My Tahsin.`:'Materi huruf My Tahsin tidak ditemukan.'),
  component:Lesson,
});
function Lesson(){const {letter}=Route.useLoaderData();return <LetterPage key={letter.id} letter={letter}/>;}
