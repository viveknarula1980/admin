import React from "react";
import ClassicsGameCard, { GameCard } from "./ClassicsGameCard";

interface ClassicsGamesGridProps {
    games: GameCard[];
}

const ClassicsGamesGrid: React.FC<ClassicsGamesGridProps> = ({ games }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game) => (
                <ClassicsGameCard key={game.id} game={game} />
            ))}
        </div>
    );
};

export default ClassicsGamesGrid;
