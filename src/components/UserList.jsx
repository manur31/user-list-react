import React from 'react'
import UserCard from './UserCard'

function UserList({users}) {
  return (
    <section className='bg-neutral-900 grid grid-cols-[repeat(auto-fill,_minmax(320px,_1fr))] gap-4 sm:px-20 px-4 py-10'>
        {users.map((user) => (
            <UserCard key={user.id} user={user}/>
        ))}
    </section>
  )
}

export default UserList