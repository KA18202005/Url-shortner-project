"use client"
import React from 'react'
import { useState } from 'react'
import Link from 'next/link'

const Shorten = () => {
    const [url, seturl] = useState("")
    const [shorturl, setShorturl] = useState("")
    const [generated, setGenerated] = useState("")

    const generate = () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "url": url,
            "shorturl": shorturl
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        fetch("/api/generate", requestOptions)
            .then((response) => response.json())
            .then((result) => {
                setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
                seturl("")
                setShorturl("")
                console.log(result)
                alert(result.message)
            })
            .catch((error) => console.error(error));
    }


    return (
        <>
            <h1 className='text-3xl font-bold text-center text-purple-700 pt-6 mb-6'>Generate your short URLs</h1>
            <div className='mx-auto max-w-lg bg-purple-100 my-12 p-8 rounded-lg flex flex-col gap-4 '>
                <div className='flex flex-col gap-2'>
                    <input type="text"
                        value={url}
                        className='border border-gray-300 px-4 py-2 focus:outline-purple-600 rounded-md'
                        placeholder='Enter your URL'
                        onChange={(e) => { seturl(e.target.value) }} />
                    <input type="text"
                        value={shorturl}
                        className='border border-gray-300 px-4 py-2 focus:outline-purple-600 rounded-md'
                        placeholder='Enter your preferred short URL text'
                        onChange={(e) => { setShorturl(e.target.value) }} />
                    <button onClick={generate} className='bg-purple-500 shadow-lg rounded-lg p-3 py-1 my-3 font-bold text-white'>Generate</button>
                </div>

                {generated && <>
                    <span className='font-bold text-lg'>Your Link</span> <code> <Link target="_blank" href={generated}>{generated}</Link></code>
                </>}
            </div>
        </>
    )
}

export default Shorten
