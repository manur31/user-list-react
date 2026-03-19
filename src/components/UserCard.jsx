import React from 'react'
import { FiGlobe, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'

function UserCard({user}) {

    const { id, name, username, email, phone, website, address, company } = user

    function getInitials(name) {
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
    }

  return (
    <article key={id} className='w-full border border-neutral-500 rounded-2xl overflow-hidden mt-2'>
        <header className='bg-blue-950 flex items-center gap-4 px-6 py-4'>
            <div className='rounded-full bg-blue-600 p-6 font-bold text-white text-lg size-14 flex items-center justify-center'>{getInitials(name)}</div>
            <section className='flex flex-col'>
                <h1 className='text-white font-bold text-xl'>{name}</h1>
                <h3 className='text-blue-300 font-medium'>@{username}</h3>
            </section>
        </header>
        
        <section className='bg-neutral-700 border-y border-neutral-500 px-6 py-4'>
            <h2 className='uppercase mb-3 text-neutral-400 text-sm  font-bold'>Contacto</h2>
            <section className='flex flex-col gap-2'>
                <article className='flex justify-between items-center'>
                    <div className='flex justify-between items-center gap-4 text-neutral-300 font-semibold'>
                        <FiMail size={20} className='text-neutral-500 '/>
                        Email
                    </div>
                    <a className='text-blue-400'>{email}</a>
                </article>
                <article className='flex justify-between items-center'>
                    <div className='flex justify-between items-center gap-4 text-neutral-300 font-semibold'>
                        <FiPhone size={20} className='text-neutral-500 '/>
                        Teléfono
                    </div>
                    <p className='text-white'>{phone}</p>
                </article>
                <article className='flex justify-between items-center'>
                    <div className='flex justify-between items-center gap-4 text-neutral-300 font-semibold'>
                        <FiGlobe size={20} className='text-neutral-500 '/>
                        Web
                    </div>
                    <a className='text-blue-400'>{website}</a>
                </article>
            </section>
        </section>

        <section className='bg-neutral-800 border-b border-neutral-500 px-6 py-4'>
            <h2 className='uppercase mb-3 text-neutral-400 text-sm font-bold'>Dirección</h2>
            <section className='flex gap-4'>
                <FiMapPin size={20} className='text-neutral-500'/>
                <article className='text-neutral-300 font-semibold'>
                    <p>{`${address.street}, ${address.suite}`}</p>
                    <p>{`${address.city}, ${address.zipcode}`}</p>
                </article>
            </section>
        </section>

        <section className='bg-neutral-700 px-6 py-4 h-full'>
            <h2 className='uppercase mb-3 text-neutral-400 text-sm  font-bold'>Empresa</h2>
            <h3 className='text-white font-bold'>{company.name}</h3>
            <p className='text-neutral-300 font-medium italic'>"{company.catchPhrase}"</p>
        </section>
    </article>
  )
}

export default UserCard