import { createAvatar } from '@dicebear/core'
import * as micah from '@dicebear/micah'
import { memo } from 'react'

// Seed yang sama menjaga avatar tetap konsisten saat tabel diurutkan.
const Avatar = memo(function Avatar({ username }) {
  const avatar = createAvatar(micah, {
    seed: username,
    backgroundColor: ['ddd6fe', 'bdebea', 'ffdfb7', 'ffcedd', 'cce1ff', 'd2eeba'],
    baseColor: ['ffdbb4', 'efb992', 'cd8664', 'f9caa0'],
    hair: ['full', 'fonze', 'dannyPhantom', 'pixie', 'turban'],
    hairColor: ['392936', '713e30', '242135', 'bd602f'],
    shirtColor: ['7155ed', '16776e', 'fd755b', '4565ce'],
    mouth: ['smile', 'laughing', 'smirk'],
    eyes: ['eyes', 'round', 'smiling'],
    glassesProbability: 25,
    facialHairProbability: 10,
    scale: 92,
    translateY: 4,
  })

  return <img className="size-9 rounded-full" src={avatar.toDataUri()} alt="" />
})

export default Avatar
