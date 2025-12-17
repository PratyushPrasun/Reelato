import React from "react";
import { motion } from "framer-motion";
import Biryani from '../assets/biryani.jpg';
import dal from '../assets/dal.jpg';
import pizza from '../assets/pizza.avif';
import berry from '../assets/berry.jpg';
import pan from '../assets/pan.jpg';
import dish from '../assets/dish.jpg';

const recipes = [
  {
    title: "Biryani",
    description: "A fragmented layerd rice dish made with aromatic spices and meat.",
    rating: 4.9,
    time: "15 min",
    image:
    Biryani,
  },
  {
    title: "Dal Makhani",
    description: "A rich creamy, and buttery North Indian lentil dish from Punjab.",
    rating: 4.7,
    time: "25 min",
    image:
    dal,
  },
  {
    title: "Gourmet Margherita Pizza",
    description: "Brick-oven baked to perfection with fresh basil and cheese.",
    rating: 4.8,
    time: "30 min",
    image:
      pizza,
  },
  {
    title: "Summer Berry Salad",
    description: "A refreshing mix of berries, greens, and vinaigrette.",
    rating: 4.9,
    time: "15 min",
    image:
      berry,
  },
  {
    title: "Fluffy Buttermilk Pancakes",
    description: "Soft, golden, and perfect with maple syrup or fruit.",
    rating: 4.7,
    time: "25 min",
    image:
      pan,
  },
];

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full relative text-center py-20 px-6 sm:px-12 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <img
            src={dish}
            alt="Dish"
            className="rounded-2xl w-full h-[400px] object-cover shadow-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent rounded-2xl"></div>

          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 text-center z-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              The Perfect Weekend Dish
            </h1>
            <p className="text-gray-300 text-lg mb-6">
              Spicy, savory, and ready in under 45 minutes. Impress everyone
              with this simple yet elegant pasta recipe.
            </p>
            <button className="bg-amber-400 hover:bg-amber-500 text-black font-semibold py-3 px-6 rounded-full transition-all duration-300 shadow-md">
              View Recipe
            </button>
          </div>
        </motion.div>
      </section>

      {/* Featured Recipes */}
      <section className="w-full px-6 sm:px-12 md:px-20 py-16 bg-[#121212]">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-white"
        >
          Featured Recipes
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {recipes.map((recipe, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-[#1f1f1f] rounded-2xl overflow-hidden shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
            >
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-48 object-cover hover:scale-110 transition-transform duration-700"
              />
              <div className="p-5">
                <h3 className="text-lg font-semibold mb-2 text-white">
                  {recipe.title}
                </h3>
                <p className="text-gray-400 text-sm mb-3">{recipe.description}</p>
                <div className="flex justify-between text-gray-300 text-sm">
                  <span>⭐ {recipe.rating}</span>
                  <span>⏱ {recipe.time}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
