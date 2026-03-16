import React from 'react';

const testimonials = [
  {
    name: 'Aarav Sharma',
    role: 'Student, Delhi University',
    feedback: '“FillIt made my college admission process so smooth! I uploaded my documents once, and within hours my filled forms were ready to download.”',
    imageSrc: 'user1.jpg',
  },
  {
    name: 'Neha Patel',
    role: 'Government Job Applicant',
    feedback: '“The best part about FillIt is how easy it is to upload documents and track status. I didn’t have to stand in queues or fill repetitive details again and again.”',
    imageSrc: 'beautiful-cute-simple-girl-pic-12-years-indian.jpeg',
  },
  // Add more testimonials here
];

const UserReviews = () => {
  return (
    <div className="bg-white py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-pink-600">What Our User Say's</h2>
        <p className="mt-2 text-gray-600">Real experiences from people who made form-filling stress-free with FillIt.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-8">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-gray-100 rounded-lg shadow-lg p-6 max-w-xs">
            <img src={testimonial.imageSrc} alt="" className="w-16 h-16 mx-auto rounded-full" />
            <div className="text-yellow-500 mt-4 mb-2 text-center">★★★★★</div>
            <p className="text-gray-700 text-center">{testimonial.feedback}</p>
            <h3 className="mt-4 text-center font-bold">{testimonial.name}</h3>
            <p className="text-center text-gray-500">{testimonial.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserReviews;