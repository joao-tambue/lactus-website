export type TeamMemberId =
  | 'anabelmoFeijo'
  | 'israelPedro'
  | 'catarinaMonteiro'
  | 'joaoTambue'
  | 'leriaBumba'
  | 'luisaTimoteo'
  | 'pauloSanguli'
  | 'lourencoCardoso'

export interface TeamMemberSocials {
  linkedin?: string
  instagram?: string
  facebook?: string
  github?: string
}

export interface TeamMember {
  id: TeamMemberId
  name: string
  imageSrc: string
  socials: TeamMemberSocials
}
