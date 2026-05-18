import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecipeController } from './recipe/recipe.controller';
import { RecipeModule } from './recipe/recipe.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '3814',
      database: 'recipe_db',
      autoLoadEntities: true,
      synchronize: true,
    }),

    RecipeModule,
  ],
  controllers: [RecipeController],
})
export class AppModule {}
