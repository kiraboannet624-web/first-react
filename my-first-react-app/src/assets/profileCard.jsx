const ProfileCard = ({ image, name, role }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 w-80 mt-2">
      <img
        src={image}
        alt={name}
        className="w-32 h-32 rounded-full object-cover block mx-auto"
      />
      <h2 className="text-3xl font-bold text-center mt-6">{name}</h2>
      <p className="mt-4 text-lg text-center">{role}</p>
      <button className="mt-6 w-full bg-blue-500 text-white py-2 rounded-lg">
        View Profile
      </button>
    </div>
  )
}

export default ProfileCard
